# views.py

from rest_framework.views import APIView
from rest_framework.response import Response
# from rest_framework.permissions import IsAuthenticated
import os, uuid, mimetypes, requests, boto3
from matify_api.models import Reel


def _normalize_video_output(out):
    """Replicate output → first usable video URL (string/list/dict)."""
    if not out:
        return None
    if isinstance(out, str):
        return out
    if isinstance(out, list):
        for item in out:
            if isinstance(item, str) and item.strip():
                return item
            if isinstance(item, dict):
                for k in ("video_url", "url", "video", "src"):
                    v = item.get(k)
                    if isinstance(v, str) and v.strip():
                        return v
        return None
    if isinstance(out, dict):
        for k in ("video_url", "url", "video", "src"):
            v = out.get(k)
            if isinstance(v, str) and v.strip():
                return v
        # nested scan
        for v in out.values():
            if isinstance(v, str) and v.strip():
                return v
            if isinstance(v, (list, dict)):
                nested = _normalize_video_output(v)
                if nested:
                    return nested
    return None


class ReelStatusView(APIView):
    # permission_classes = [IsAuthenticated]

    def _download_and_upload_video_to_s3(self, url: str) -> str:
        """Download video from external URL and re-upload to S3. Return permanent public URL."""
        resp = requests.get(url, stream=True, timeout=180)
        if resp.status_code != 200:
            raise Exception(f"Failed to download video ({resp.status_code})")
        resp.raw.decode_content = True

        # Pick a sensible content-type & extension
        content_type = resp.headers.get("Content-Type", "video/mp4")
        if content_type == "application/octet-stream":
            content_type = "video/mp4"  # fallback
        ext = mimetypes.guess_extension(content_type) or ".mp4"

        filename = f"reels/{uuid.uuid4()}{ext}"

        bucket = os.getenv("GALLERY_BUCKET_NAME") or os.getenv("AWS_STORAGE_BUCKET_NAME")
        if not bucket:
            raise Exception("No S3 bucket configured: set GALLERY_BUCKET_NAME or AWS_STORAGE_BUCKET_NAME")
        region = os.getenv("AWS_REGION", "us-east-1")

        s3 = boto3.client(
            "s3",
            aws_access_key_id=os.getenv("AWS_ACCESS_KEY_ID"),
            aws_secret_access_key=os.getenv("AWS_SECRET_ACCESS_KEY"),
            region_name=region,
        )

        s3.upload_fileobj(
            resp.raw,
            bucket,
            filename,
            ExtraArgs={"ContentType": content_type, "ACL": "public-read"},
        )

        # Public URL
        if region == "us-east-1":
            return f"https://{bucket}.s3.amazonaws.com/{filename}"
        return f"https://{bucket}.s3.{region}.amazonaws.com/{filename}"

    def get(self, request, prediction_id):
        API_URL = f"https://api.replicate.com/v1/predictions/{prediction_id}"
        TOKEN = os.environ.get("REPLICATE_TOKEN")
        if not TOKEN:
            return Response({"error": "REPLICATE_TOKEN missing"}, status=500)

        try:
            resp = requests.get(API_URL, headers={"Authorization": f"Bearer {TOKEN}"}, timeout=60)
        except requests.RequestException as e:
            return Response({"error": f"Replicate request error: {e}"}, status=502)

        if resp.status_code >= 400:
            try:
                return Response(resp.json(), status=resp.status_code)
            except Exception:
                return Response({"error": f"Replicate error {resp.status_code}"}, status=resp.status_code)

        data = resp.json() or {}
        if data.get("error"):
            return Response(data, status=502)

        status = data.get("status")
        output = data.get("output")
        normalized_video_url = _normalize_video_output(output)
        final_s3_url = None

        # Update DB and rehost on success
        try:
            reel = Reel.objects.get(prediction_id=prediction_id)
            if status:
                reel.status = status

            if status == "succeeded" and normalized_video_url:
                try:
                    final_s3_url = self._download_and_upload_video_to_s3(normalized_video_url)
                    reel.video_url = final_s3_url
                except Exception as up_err:
                    # Fallback to original transient URL if S3 upload fails
                    reel.video_url = normalized_video_url
                    data["s3_upload_error"] = str(up_err)

            reel.save()
        except Reel.DoesNotExist:
            pass

        # Help FE
        data["normalized_output"] = normalized_video_url
        if final_s3_url:
            data["final_video_url"] = final_s3_url

        return Response(data)

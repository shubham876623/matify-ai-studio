# views.py

from rest_framework.views import APIView
from rest_framework.response import Response
# from rest_framework.permissions import IsAuthenticated
import os, uuid, mimetypes, requests, boto3
from matify_api.models import Quickshot
from matify_api.serializers import QuickshotSerializer
def _normalize_output(out):
    if not out:
        return None
    if isinstance(out, str):
        return out
    if isinstance(out, list):
        for item in out:
            if isinstance(item, str) and item.strip():
                return item
            if isinstance(item, dict):
                for k in ("image_url", "url", "image", "src"):
                    v = item.get(k)
                    if isinstance(v, str) and v.strip():
                        return v
        return None
    if isinstance(out, dict):
        for k in ("image_url", "url", "image", "src"):
            v = out.get(k)
            if isinstance(v, str) and v.strip():
                return v
        for v in out.values():
            if isinstance(v, str) and v.strip():
                return v
            if isinstance(v, (list, dict)):
                nested = _normalize_output(v)
                if nested:
                    return nested
    return None


class QuickshotStatusView(APIView):
    # permission_classes = [IsAuthenticated]

    # 🔹 Define the helper INSIDE the class so `self.download_and_upload_to_s3(...)` works
    def download_and_upload_to_s3(self, url: str) -> str:
        """Download external image and re-upload to your S3; return permanent public URL."""
        resp = requests.get(url, stream=True, timeout=60)
        if resp.status_code != 200:
            raise Exception(f"Failed to download image ({resp.status_code})")

        resp.raw.decode_content = True
        content_type = resp.headers.get("Content-Type", "image/png")

        ext = mimetypes.guess_extension(content_type) or ".png"
        # optional: put in a folder prefix for organization
        filename = f"quickshot/{uuid.uuid4()}{ext}"

        bucket_name = os.getenv("GALLERY_BUCKET_NAME") or os.getenv("AWS_STORAGE_BUCKET_NAME")
        if not bucket_name:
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
            bucket_name,
            filename,
            ExtraArgs={"ContentType": content_type, "ACL": "public-read"},  # requires bucket to allow public ACLs
        )

        # Build public URL (note us-east-1 special-case)
        if region == "us-east-1":
            return f"https://{bucket_name}.s3.amazonaws.com/{filename}"
        return f"https://{bucket_name}.s3.{region}.amazonaws.com/{filename}"

    def get(self, request, prediction_id):
        api_url = f"https://api.replicate.com/v1/predictions/{prediction_id}"
        token = os.environ.get("REPLICATE_TOKEN")

        if not token:
            return Response({"error": "REPLICATE_TOKEN missing"}, status=500)

        headers = {"Authorization": f"Bearer {token}"}

        try:
            resp = requests.get(api_url, headers=headers, timeout=30)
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

        status = data.get("status")          # starting | processing | succeeded | failed | canceled
        output = data.get("output")          # could be string/array/object
        normalized_output = _normalize_output(output)

        # Update DB + re-host to your S3 when succeeded
        final_image_url = None
        try:
            quickshot = Quickshot.objects.get(prediction_id=prediction_id)

            if status:
                quickshot.status = status

            if status == "succeeded" and normalized_output:
                try:
                    final_image_url = self.download_and_upload_to_s3(normalized_output)
                    quickshot.image_url = final_image_url
                except Exception as up_err:
                    # fallback: at least save original URL so FE can still show
                    quickshot.image_url = normalized_output
                    data["s3_upload_error"] = str(up_err)

            quickshot.save()
        except Quickshot.DoesNotExist:
            pass

        # Send helpful fields back to FE
        data["normalized_output"] = normalized_output
        if final_image_url:
            data["final_image_url"] = final_image_url

        return Response(data)
    

   


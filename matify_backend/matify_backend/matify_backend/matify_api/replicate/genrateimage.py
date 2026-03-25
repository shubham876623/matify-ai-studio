from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.conf import settings
from matify_api.models import Proshots
from matify_api.services.uploadtos3 import upload_file_to_s3

import os
import requests

class ReplicatePredictionView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        replicate_token = os.getenv("REPLICATE_TOKEN")
        if not replicate_token:
            return Response(
                {"error": "REPLICATE_TOKEN not set"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        version_raw = request.data.get("version")
        input_data = request.data.get("input")

        if not version_raw or not input_data:
            return Response(
                {"error": "Both 'version' and 'input' are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # version can be like "owner/model:version_hash" OR just "version_hash"
        if ":" in version_raw:
            try:
                version = version_raw.split(":", 1)[1]
            except Exception:
                version = version_raw
        else:
            version = version_raw

        # ---- input defaults / normalization ----
        # ensure we don't KeyError on format
        fmt = str(input_data.get("format", "")).lower()
        if "jpeg" in fmt:
            output_format = "jpg"
        elif fmt in {"png", "jpg", "jpeg", "webp"}:
            output_format = "jpg" if fmt == "jpeg" else fmt
        else:
            # sensible default
            output_format = "png"

        # set defaults (only if not already present)
        input_data.setdefault("num_inference_steps", 50)
        input_data.setdefault("lora_scale", 1)
        input_data.setdefault("megapixels", "1")
        input_data.setdefault("guidance_scale", 3)
        input_data.setdefault("output_quality", 80)
        input_data.setdefault("prompt_strength", 0.8)
        input_data.setdefault("extra_lora_scale", 1)
        input_data.setdefault("go_fast", False)
        input_data["output_format"] = output_format

        payload = {
            "version": version,
            "input": input_data,
        }

        headers = {
            "Authorization": f"Token {replicate_token}",
            "Content-Type": "application/json",
            # Prefer: wait = synchronous response (blocking until done)
            "Prefer": "wait",
        }

        try:
            r = requests.post(
                "https://api.replicate.com/v1/predictions",
                json=payload,
                headers=headers,
                timeout=120,
            )
            r.raise_for_status()
            response_data = r.json()

            # ---- Normalize output URL ----
            # Replicate often returns {"output": ["https://..."]} or {"output": "https://..."}
            output = response_data.get("output")
            url = None

            if isinstance(output, list) and output:
                url = output[0]
            elif isinstance(output, dict):
                # sometimes backends wrap the url
                url = (
                    output.get("image_url")
                    or output.get("video_url")
                    or output.get("url")
                )
            elif isinstance(output, str):
                url = output

            if not url:
                return Response(
                    {"error": "No output URL returned from Replicate.", "raw": response_data},
                    status=status.HTTP_502_BAD_GATEWAY,
                )

            # ---- Upload to S3 ----
            try:
                s3_url = upload_file_to_s3(url)  # assumes this returns a public URL string
            except Exception as e:
                return Response(
                    {"error": f"S3 upload failed: {e}"},
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR,
                )

            # ---- Save Proshot ----
            pro = Proshots.objects.create(user=request.user, proshot_url=s3_url)

            # ---- Return clean response ----
            clean = {
                "id": pro.id,
                "output": [s3_url],          # keep array format for frontend consistency
                "original_output_url": url,  # optional: for debugging/traceability
                "message": "Pro shot generated and saved.",
            }
            return Response(clean, status=status.HTTP_201_CREATED)

        except requests.exceptions.RequestException as e:
            # network/HTTP errors from Replicate
            detail = getattr(e.response, "text", str(e))
            return Response({"error": f"Replicate request failed: {detail}"}, status=502)
        except Exception as e:
            # catch-all
            return Response({"error": f"Unexpected error: {e}"}, status=500)

# views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser
from rest_framework.permissions import IsAuthenticated
from django.conf import settings
import os, requests
from matify_api.services.uploadtos3 import upload_file_to_s3
from matify_api.models import Quickshot  # <- model you created
from matify_api.serializers import QuickshotSerializer
# ... your existing imports

class QuickshotView(APIView):
    parser_classes = [MultiPartParser]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        prompt = request.POST.get("prompt")
        image_file = request.FILES.get("image")

        if not prompt and not image_file:
            return Response({"error": "Either prompt or image is required"}, status=400)

        reference_image_url = None
        if image_file:
            reference_image_url = upload_file_to_s3(image_file)

        url = "https://api.replicate.com/v1/models/ideogram-ai/ideogram-character/predictions"
        headers = {
            "Authorization": f"Bearer {os.getenv('REPLICATE_TOKEN')}",
            "Content-Type": "application/json",
        }
        payload = {"input": {"prompt": prompt or "", "character_reference_image": reference_image_url}}

        r = requests.post(url, headers=headers, json=payload, timeout=60)
        if r.status_code >= 400:
            try:
                return Response(r.json(), status=r.status_code)
            except Exception:
                return Response({"error": "Replicate request failed"}, status=r.status_code)

        data = r.json() or {}
        prediction_id = data.get("id")
        status = data.get("status", "processing")
        output = data.get("output")

        if not prediction_id:
            # Fallback if the model returned immediate output (rare) or error payload
            return Response({"error": "No prediction id returned from Replicate", "data": data}, status=502)

        Quickshot.objects.get_or_create(
            user=request.user,
            prediction_id=prediction_id,
            defaults={"status": status, "image_url": None},
        )

        return Response(
            {
                "prediction_id": prediction_id,
                "status": status,
                "image_url": None  # FE should poll /quickshot/status/<id> for the final url
            },
            status=201,
        )
    def get(self, request):
        quickshots = Quickshot.objects.filter(status="succeeded").order_by("-created_at")
        serializer = QuickshotSerializer(quickshots, many=True)
        return Response(serializer.data, status=200)

        




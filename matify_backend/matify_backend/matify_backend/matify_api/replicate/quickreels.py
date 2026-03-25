from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.permissions import IsAuthenticated
import os
import requests
from matify_api.models import Reel

from matify_api.serializers import ReelSerializer

from matify_api.services.uploadtos3 import upload_file_to_s3


class QuickreelView(APIView):
    parser_classes = [MultiPartParser, FormParser]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        prompt = request.POST.get("prompt", "")
        image_file = request.FILES.get("image")

     

        if not prompt and not image_file:
            return Response({"error": "Either prompt or image is required"}, status=400)

        # 1️⃣ Upload image to S3 (optional)
        public_url = None
        if image_file:
            try:
                public_url = upload_file_to_s3(image_file)  # returns public URL
            except Exception as e:
                return Response({"error": f"S3 upload failed: {e}"}, status=502)

        # 2️⃣ Call Replicate API
        API_URL = "https://api.replicate.com/v1/models/kwaivgi/kling-v1.6-pro/predictions"
        TOKEN = os.environ.get("REPLICATE_TOKEN")

        if not TOKEN:
            return Response({"error": "REPLICATE_TOKEN not set in environment"}, status=500)

        headers = {
            "Authorization": f"Bearer {TOKEN}",
            "Content-Type": "application/json",
        }

        payload = {
            "input": {
                "prompt": prompt,
                "start_image": public_url,
            }
        }

        try:
            resp = requests.post(API_URL, headers=headers, json=payload, timeout=60)
         
            data = resp.json()
        except Exception as e:
            return Response({"error": f"Replicate API call failed: {e}"}, status=502)

        prediction_id = data.get("id")
        status = data.get("status", "processing")

        if not prediction_id:
            return Response({"error": "No prediction_id returned from Replicate", "details": data}, status=502)

        # 3️⃣ Save to DB
        reel = Reel.objects.create(
            user=request.user,
            prediction_id=prediction_id,
           
            status=status,
        )

        return Response({
            "reel_id": reel.id,
            "prediction_id": prediction_id,
            "status": status
        })
    def get(self, request):
        reels = Reel.objects.filter(status="succeeded").order_by("-created_at")
        serializer = ReelSerializer(reels, many=True)
        return Response(serializer.data, status=200)
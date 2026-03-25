# views.py
import os, requests
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from dotenv import load_dotenv

from ..models import GeneratedVideo
from ..serializers import HeygenVideoRequestSerializer, GeneratedVideoSerializer

from rest_framework.parsers import MultiPartParser
load_dotenv()


class HeygenAvatarUploadView(APIView):
    parser_classes = [MultiPartParser]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        file_obj = request.FILES.get("file")
        # print(file_obj)
        if not file_obj:
            return Response({"error": "No photo uploaded"}, status=400)

        headers = {"X-Api-Key": os.getenv("HEYGEN_API_KEY")}
        files = {"file": (file_obj.name, "https://genrated-images.s3.us-east-1.amazonaws.com/uploads/2086f652c98e49f6b2f5d785133c7a18_out-0.jpg", file_obj.content_type)}
        print(files)
        # try:
        res = requests.post("https://api.heygen.com/v1/assets/upload",
                            headers=headers, files=files)
        print(res.text)
        # return Response(res.json(), status=res.status_code)
        # except Exception as e:
        #     return Response({"error": str(e)}, status=500)

class HeygenAudioUploadView(APIView):
    """
    Upload an audio file (mp3/wav) to HeyGen to get an audio_asset_id.
    """
    parser_classes = [MultiPartParser]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        file_obj = request.FILES.get("file")
        if not file_obj:
            return Response({"error": "No file uploaded"}, status=400)

        headers = {"X-Api-Key": os.getenv("HEYGEN_API_KEY")}
        files = {"file": (file_obj.name, file_obj, file_obj.content_type)}

        try:
            res = requests.post("https://api.heygen.com/v1/assets/upload",
                                headers=headers, files=files)

            if res.ok:
                return Response(res.json())   # returns asset_id + URL
            else:
                return Response({"error": res.text}, status=res.status_code)

        except Exception as e:
            return Response({"error": str(e)}, status=500)
        

class HeygenVideoGenerateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        avatar_id = request.data.get("avatar_id")
        audio_asset_id = request.data.get("audio_asset_id")
        background_color = request.data.get("background_color", "#ffffff")

        if not avatar_id or not audio_asset_id:
            return Response({"error": "Missing avatar_id or audio_asset_id"}, status=400)

        payload = {
            "video_inputs": [
                {
                    "character": {
                        "type": "avatar",
                        "avatar_id": avatar_id,
                        "avatar_style": "normal",
                    },
                    "voice": {
                        "type": "audio",
                        "audio_asset_id": audio_asset_id
                    },
                    "background": {
                        "type": "color",
                        "value": background_color,
                    }
                }
            ]
        }

        headers = {
            "X-Api-Key": os.getenv("HEYGEN_API_KEY"),
            "Content-Type": "application/json",
        }

        try:
            res = requests.post("https://api.heygen.com/v2/video/generate",
                                headers=headers, json=payload)
            return Response(res.json(), status=res.status_code)
        except Exception as e:
            return Response({"error": str(e)}, status=500)

        
        
class HeygenVideoStatusView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, video_id):
        url = f"https://api.heygen.com/v1/video.status?video_id={video_id}"
        headers = {"Authorization": f"Bearer {os.getenv('HEYGEN_API_KEY')}"}

        try:
            res = requests.get(url, headers=headers)
            if res.ok:
                data = res.json().get("data", {})
                GeneratedVideo.objects.filter(video_id=video_id).update(
                    status=data.get("status"),
                    video_url=data.get("video_url")
                )
                video = GeneratedVideo.objects.get(video_id=video_id)
                return Response(GeneratedVideoSerializer(video).data)
            else:
                return Response({"error": res.text}, status=res.status_code)
        except Exception as e:
            return Response({"error": str(e)}, status=500)

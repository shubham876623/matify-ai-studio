from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
import os, time, requests

ASSET_UPLOAD_URL  = "https://upload.heygen.com/v1/asset"
CREATE_GROUP_URL  = "https://api.heygen.com/v2/photo_avatar/avatar_group/create"
TRAIN_URL         = "https://api.heygen.com/v2/photo_avatar/train"
TRAIN_STATUS_URL  = "https://api.heygen.com/v2/photo_avatar/train/status/{group_id}"
GROUP_AVATARS_URL = "https://api.heygen.com/v2/avatar_group/{group_id}/avatars"


class AvatarView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        image_url = request.data.get("image_url")

        print("📸 Got Image URL:", image_url)

        # 0) API key
        HEYGEN_API_KEY = os.getenv("HEYGEN_API_KEY") or getattr(settings, "HEYGEN_API_KEY", None)
        if not HEYGEN_API_KEY:
            return Response({"error": "HEYGEN_API_KEY not configured on server"}, status=500)

        if not image_url:
            return Response({"error": "image_url required"}, status=400)

        try:
            # 1) Download image from URL
            response = requests.get(image_url, timeout=30)
            if not response.ok:
                return Response({"error": "Failed to download image from URL"}, status=400)
            
            image_data = response.content
            content_type = response.headers.get('content-type', 'image/jpeg')

            # 2) Upload image to Heygen -> image_key
            up_headers = {
                "X-Api-Key": HEYGEN_API_KEY, 
                "Content-Type": content_type, 
                "Accept": "application/json"
            }
            
            up = requests.post(ASSET_UPLOAD_URL, headers=up_headers, data=image_data, timeout=60)
            try:
                up_payload = up.json()
            except ValueError:
                up_payload = {"non_json_body": up.text}
                
            if not up.ok:
                return Response({"error": "upload failed", "status": up.status_code, "body": up_payload}, status=502)

            image_key = (up_payload.get("data") or {}).get("image_key")
            if not image_key:
                return Response({"error": "image_key not returned", "raw": up_payload}, status=502)

            # 3) Create Photo Avatar Group -> group_id
            cg_headers = {"X-Api-Key": HEYGEN_API_KEY, "Content-Type": "application/json"}
            payload = {
                "name": f"tp_{request.user.username}_{int(time.time())}", 
                "image_key": image_key
            }
            
            cg = requests.post(CREATE_GROUP_URL, headers=cg_headers, json=payload, timeout=60)
            try:
                cg_payload = cg.json()
            except ValueError:
                cg_payload = {"non_json_body": cg.text}
                
            if not cg.ok:
                return Response({"error": "group create failed", "status": cg.status_code, "body": cg_payload}, status=502)

            data_block = cg_payload.get("data") or {}
            group_id = data_block.get("id") or data_block.get("group_id")
            if not group_id:
                return Response({"error": "group_id missing", "raw": cg_payload}, status=502)

            # 4) Trigger training (non-blocking)
            requests.post(TRAIN_URL, headers=cg_headers, json={"group_id": group_id}, timeout=30)

            # 5) Poll up to ~45s for a completed look -> talking_photo_id
            deadline = time.time() + 45
            while time.time() < deadline:
                st = requests.get(TRAIN_STATUS_URL.format(group_id=group_id),
                                  headers={"X-Api-Key": HEYGEN_API_KEY}, timeout=30)
                if st.ok:
                    try:
                        st_payload = st.json()
                    except ValueError:
                        st_payload = {"non_json_body": st.text}
                        
                    status_str = (st_payload.get("data", {}).get("status")
                                  or st_payload.get("data", {}).get("train_status")
                                  or "").lower()

                    if status_str in ("ready", "completed", "success"):
                        ga = requests.get(GROUP_AVATARS_URL.format(group_id=group_id),
                                          headers={"X-Api-Key": HEYGEN_API_KEY}, timeout=30)
                        if not ga.ok:
                            # even if listing fails, let client poll later
                            break
                            
                        try:
                            ga_payload = ga.json()
                        except ValueError:
                            ga_payload = {"non_json_body": ga.text}
                            
                        avatar_list = (ga_payload.get("data") or {}).get("avatar_list") or []
                        for a in avatar_list:
                            if str(a.get("status", "")).lower() == "completed" and a.get("id"):
                                return Response({"talking_photo_id": a["id"]}, status=200)
                time.sleep(3)

            # Not ready yet -> client should poll later with group_id
            return Response({"group_id": group_id, "status": "processing"}, status=202)

        except requests.RequestException as rexc:
            # network / HTTP errors
            body = getattr(rexc, "response", None).text if getattr(rexc, "response", None) else None
            return Response({"error": "HeyGen request error", "detail": str(rexc), "body": body}, status=502)
        except Exception as e:
            return Response({"error": str(e)}, status=500)
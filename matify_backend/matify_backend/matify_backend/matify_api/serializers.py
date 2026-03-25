from rest_framework import serializers
from .models import TrainedModel ,Gallery ,UserCredits
from rest_framework import serializers
from .models import GeneratedImage, ProcessedImage ,GeneratedVideo
from rest_framework import serializers
from .models import Reel,Quickshot
from .models import Proshots

class GeneratedImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = GeneratedImage
        fields = ['id', 'user', 'image_url', 'created_at']

class ProcessedImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProcessedImage
        fields = ['id', 'user', 'image_url', 'source', 'description', 'created_at']


class TrainedModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrainedModel
        fields = '__all__'

class GallerySerializer(serializers.ModelSerializer):
    class Meta:
        model = Gallery
        fields = ['id', 'image_url', 'created_at']
        
        


class UserCreditsSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserCredits
        fields = ['credits_remaining', 'credits_used']
        
class HeygenVideoCreateSerializer(serializers.Serializer):
    input_text = serializers.CharField()
    avatar_id = serializers.CharField()
    voice_id = serializers.CharField()
    background_color = serializers.CharField(required=False, default="#ffffff")
    video_size = serializers.CharField(required=False, default="1080p")


from rest_framework import serializers
from .models import GeneratedVideo


class GeneratedVideoSerializer(serializers.ModelSerializer):
    class Meta:
        model = GeneratedVideo
        fields = [
            "id",
            "video_id",
            "status",
            "avatar_id",
            "voice_id",
            "audio_asset_id",
            "audio_url",
            "input_text",
            "video_url",
            "created_at",
        ]


class HeygenVideoRequestSerializer(serializers.Serializer):
    """
    Serializer for video creation requests (supports both TTS and Audio).
    """
    avatar_id = serializers.CharField()
    avatar_style = serializers.CharField(default="normal")
    background_color = serializers.CharField(default="#ffffff")

    # === TTS Fields ===
    input_text = serializers.CharField(required=False, allow_blank=True)
    voice_id = serializers.CharField(required=False, allow_blank=True)

    # === Audio Fields ===
    audio_asset_id = serializers.CharField(required=False, allow_blank=True)
    audio_url = serializers.URLField(required=False, allow_blank=True)

    def validate(self, data):
        """
        Ensure that either:
          - TTS: input_text + voice_id
          - OR Audio: audio_asset_id OR audio_url
        """
        input_text = data.get("input_text")
        voice_id = data.get("voice_id")
        audio_asset_id = data.get("audio_asset_id")
        audio_url = data.get("audio_url")

        if input_text and voice_id:
            # ✅ TTS mode
            return data

        if audio_asset_id or audio_url:
            # ✅ Audio mode
            return data

        raise serializers.ValidationError(
            "You must provide either (input_text + voice_id) for TTS "
            "OR (audio_asset_id / audio_url) for custom audio."
        )
    



class ReelSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reel
        fields = "__all__"


# serializers.py

class QuickshotSerializer(serializers.ModelSerializer):
    class Meta:
        model = Quickshot
        fields = "__all__"





class ProshotsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Proshots
        fields = ["id", "user", "proshot_url", "created_at"]
        read_only_fields = ["id", "created_at", "user"]  # user hum request.user se set karenge

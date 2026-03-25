from django.db import models
from django.contrib.auth.models import AbstractUser
# from django.contrib.auth import get_user_model
from django.conf import settings
from django.db import models
from django.contrib.auth.models import User

class CustomUser(AbstractUser):
    email = models.EmailField(unique=True)
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    def __str__(self):
        return self.email




class TrainedModel(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    training_id = models.CharField(max_length=255, unique=True)
    trigger_word = models.CharField(max_length=100)
    image_url = models.URLField(max_length=1000, null=True, blank=True)
    status = models.CharField(max_length=50, default="starting")
    version_id = models.CharField(max_length=255, null=True, blank=True)
    created_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.user.email} - {self.trigger_word} ({self.status})"




class Gallery(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="gallery_images")
    image_url = models.URLField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.email} - {self.image_url}"
    




class UserCredits(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="user_credits")
    credits_remaining = models.IntegerField(default=0)
    credits_used = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.user.email} - Remaining: {self.credits_remaining}, Used: {self.credits_used}"




class GeneratedImage(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="user_genrated_images")
    image_url = models.URLField()
    created_at = models.DateTimeField(auto_now_add=True)
    
class ProcessedImage(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="user_processed_images")
    image_url = models.URLField()
    source = models.ForeignKey(GeneratedImage, on_delete=models.SET_NULL, null=True, blank=True)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    
# hey gen avtar creattion end point 

class GeneratedVideo(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    video_id = models.CharField(max_length=255, unique=True)
    status = models.CharField(max_length=50, default="processing")
    avatar_id = models.CharField(max_length=100)

    # === Voice / Audio handling ===
    voice_id = models.CharField(
        max_length=255, blank=True, null=True,
        help_text="HeyGen voice ID (used for TTS voices)"
    )
    audio_asset_id = models.CharField(
        max_length=255, blank=True, null=True,
        help_text="HeyGen asset ID if using uploaded audio"
    )
    audio_url = models.URLField(
        blank=True, null=True,
        help_text="External audio URL if provided"
    )

    # === Video metadata ===
    input_text = models.TextField(
        blank=True, null=True,
        help_text="TTS input text (if applicable)"
    )
    video_url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Video {self.video_id} ({self.status})"
    




class Reel(models.Model):
    STATUS_CHOICES = (
        ("processing", "Processing"),
        ("succeeded", "Succeeded"),
        ("failed", "Failed"),
    )

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="Reels")

    prediction_id = models.CharField(max_length=255, unique=True)
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default="processing")
    video_url = models.URLField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user} - {self.status}"
    

# models.py

class Quickshot(models.Model):
    STATUS_CHOICES = (
        ("processing", "Processing"),
        ("succeeded", "Succeeded"),
        ("failed", "Failed"),
    )

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="quickshots")
    prediction_id = models.CharField(max_length=255, unique=True)
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default="processing")
    image_url = models.URLField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user} - {self.status}"



class Proshots(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="proshots"   # ✅ yaha quickshots ki jagah proshots rakha
    )
    proshot_url = models.URLField(max_length=500)

    created_at = models.DateTimeField(auto_now_add=True)  # optional, for tracking

    def __str__(self):
        return f"Proshot by {self.user} - {self.proshot_url}"


    



    






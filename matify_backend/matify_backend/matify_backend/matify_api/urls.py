from django.urls import path
from .replicate.genrateimage import  ReplicatePredictionView
from .replicate.quickshots import QuickshotView
from .replicate.quickreels import QuickreelView 
from .heygen.avtarcreate import AvatarView
from .replicate.proshots import ProshortView
from .replicate.quickshotStatus import QuickshotStatusView
from .replicate.reelStatusView import ReelStatusView
from .replicate.trainedmodels import  UserTrainedModelsView
from .replicate.training import  ReplicateModelTrainingView
from .views import GeneratedImageView, ProcessedImageView
from .edit_views.upscaling import UpscaleImageView
from .edit_views.bg_swap import BackgroundReplacementView
from .edit_views.add_accessories import AddAccessoriesView
from .edit_views.objectremovel import ObjectRemoverView
from .edit_views.color_correction import ColorCorrectionView
from .edit_views.outfit_swap import OutfitSwapView
from .Gallery_view.galleryaction import GalleryView
from .paymentgateway.razorpay_gateway import CreateRazorpayOrderView
from .credits_management.creditsviews import CreditsView 
from .credits_management.dedcutcredits import DeductCreditsView 
from .heygen.video_creation import HeygenVideoGenerateView, HeygenVideoStatusView ,HeygenAudioUploadView,HeygenAvatarUploadView

urlpatterns = [
    path('trainings/', UserTrainedModelsView.as_view()),
    path("predict/", ReplicatePredictionView.as_view()),
    path("train/", ReplicateModelTrainingView.as_view()),
    path("color-correction/", ColorCorrectionView.as_view()),
    path('gallery/', GalleryView.as_view(), name='user-gallery'),
    path("background-remove/",BackgroundReplacementView.as_view()),
    path("outfit-swap/", OutfitSwapView.as_view()),
    path("object-removal/", ObjectRemoverView.as_view(), name="object-removal"),
    path("upscale/", UpscaleImageView.as_view(), name="upscale_image_http"),
    path("add-accessories/", AddAccessoriesView.as_view(), name="add-accessories"),
    path("credits/",CreditsView.as_view(),name="credit views"),
    path("dedctcredit/", DeductCreditsView.as_view(), name="dedcutcredit"),
    path('generated-images/', GeneratedImageView.as_view(), name='generated-images'),
    path('processed-images/', ProcessedImageView.as_view(), name='processed-images'),
    path('create-razorpay-order/', CreateRazorpayOrderView.as_view()),
    path("heygen/generate/", HeygenVideoGenerateView.as_view(), name="heygen-generate"),
    path("heygen/status/<str:video_id>/", HeygenVideoStatusView.as_view(), name="heygen-status"),
    path("heygen/upload-audio/", HeygenAudioUploadView.as_view(), name="heygen-upload-audio"),
    path("heygen/upload-avatar/", HeygenAvatarUploadView.as_view(), name="heygen-upload-avatar"),
    path("quickshot/", QuickshotView.as_view(), name="quickshot"),
    path('quickshot/status/<str:prediction_id>/', QuickshotStatusView.as_view(), name='quickshot-status'),

    path("quickreel/", QuickreelView.as_view(), name="quickreel"),
    path("reel-status/<str:prediction_id>/", ReelStatusView.as_view(), name="reel_status"),
    path("avatar/", AvatarView.as_view(), name="avatar"),
    path("proshot/", ProshortView.as_view(), name="proshots"),
    

]
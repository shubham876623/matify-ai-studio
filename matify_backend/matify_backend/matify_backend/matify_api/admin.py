# admin.py
from django.contrib import admin
from .models import TrainedModel
from .models import Proshots

from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser, TrainedModel,Gallery ,UserCredits ,Reel, GeneratedImage, ProcessedImage ,GeneratedVideo,Quickshot

@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    model = CustomUser
    list_display = ('id', 'email', 'username', 'is_staff', 'is_active')
    list_filter = ('is_staff', 'is_active', 'is_superuser')
    search_fields = ('email', 'username')
    ordering = ('email',)

    fieldsets = (
        (None, {'fields': ('username', 'email', 'password')}),
        ('Permissions', {'fields': ('is_staff', 'is_active', 'is_superuser', 'groups', 'user_permissions')}),
        ('Important dates', {'fields': ('last_login',)}),
    )

    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('username', 'email', 'password1', 'password2', 'is_staff', 'is_active')}
        ),
    )

@admin.register(TrainedModel)
class TrainedModelAdmin(admin.ModelAdmin):
    list_display = ['id', 'get_user_email', 'training_id', 'status', 'created_at','image_url']
    
    def get_user_email(self, obj):
        return obj.user.email
    get_user_email.short_description = 'User Email'
    
    
    

@admin.register(Gallery)
class TrainedModelAdmin(admin.ModelAdmin):
    list_display = ['id', 'user','image_url', 'created_at' ]



@admin.register(UserCredits)
class UserCreditsAdmin(admin.ModelAdmin):
    list_display = ('user', 'credits_remaining', 'credits_used')
    
    
    
@admin.register(GeneratedImage)
class GeneratedImageAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'image_url', 'created_at')
    search_fields = ('user__email',)
    list_filter = ('created_at',)

@admin.register(ProcessedImage)
class ProcessedImageAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'image_url', 'source', 'created_at')
    search_fields = ('user__email',)
    list_filter = ('created_at',)
    
@admin.register(GeneratedVideo)
class GeneratedVideoAdmin(admin.ModelAdmin):
    list_display = ("id","user","video_id","status" ,"avatar_id","voice_id","input_text","created_at")

@admin.register(Reel)
class ReelAdmin(admin.ModelAdmin):
    list_display = ("id","user","prediction_id","status" ,"video_url","created_at")


@admin.register(Quickshot)
class QuickshotAdmin(admin.ModelAdmin):
    list_display = ("id","user","prediction_id","status" ,"image_url","created_at") 



@admin.register(Proshots)
class ProshotsAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "proshot_url", "created_at")        
from matify_api.models import Proshots
from matify_api.serializers import ProshotsSerializer
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.permissions import IsAuthenticated

class ProshortView(APIView):
    parser_classes = [MultiPartParser, FormParser]
    permission_classes = [IsAuthenticated]

    def get(self, request):
        proshots = Proshots.objects.all().order_by("-created_at")
        serializer = ProshotsSerializer(proshots, many=True)
        return Response(serializer.data, status=200)

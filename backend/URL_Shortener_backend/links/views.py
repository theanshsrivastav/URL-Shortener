from django.shortcuts import render

# Create your views here.
from rest_framework import status, generics
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404, redirect
from django.http import HttpResponse
from .models import Link
from .serializers import LinkSerializer, CreateLinkSerializer


class LinkListView(generics.ListAPIView):
    """
    GET /api/links/
    List all shortened links with analytics
    """
    queryset = Link.objects.all()
    serializer_class = LinkSerializer


class LinkCreateView(generics.CreateAPIView):
    """
    POST /api/links/
    Create a new shortened link
    
    Request body:
    {
        "long_url": "https://example.com/very/long/url",
        "custom_alias": "my-link"  // optional
    }
    """
    serializer_class = CreateLinkSerializer
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        link = serializer.save()
        
        # Return the created link with full details
        response_serializer = LinkSerializer(link, context={'request': request})
        return Response(
            response_serializer.data,
            status=status.HTTP_201_CREATED
        )


class LinkDetailView(generics.RetrieveAPIView):
    """
    GET /api/links/{short_code}/
    Get details and analytics for a specific link
    """
    queryset = Link.objects.all()
    serializer_class = LinkSerializer
    lookup_field = 'short_code'


@api_view(['GET'])
def redirect_view(request, short_code):
    """
    GET /{short_code}
    Redirect to the original URL and track the click
    
    This handles the actual URL redirection.
    When someone visits http://yourdomain.com/abc123,
    they get redirected to the original long URL.
    """
    link = get_object_or_404(Link, short_code=short_code)
    
    # Increment click count and create analytics record
    link.increment_clicks()
    
    # Redirect to the original URL
    return redirect(link.long_url)


@api_view(['DELETE'])
def delete_link_view(request, short_code):
    """
    DELETE /api/links/{short_code}/
    Delete a shortened link
    """
    link = get_object_or_404(Link, short_code=short_code)
    link.delete()
    
    return Response(
        {"message": "Link deleted successfully"},
        status=status.HTTP_204_NO_CONTENT
    )
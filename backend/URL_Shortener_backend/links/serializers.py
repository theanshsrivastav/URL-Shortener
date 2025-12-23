from rest_framework import serializers
from .models import Link, ClickAnalytics
from .utils import generate_short_code, validate_custom_alias
from django.db.models import Count
from django.db.models.functions import TruncDate


class LinkSerializer(serializers.ModelSerializer):
    short_url = serializers.SerializerMethodField()
    daily_clicks = serializers.SerializerMethodField()
    
    class Meta:
        model = Link
        fields = ['id', 'long_url', 'short_code', 'short_url', 'clicks', 
                  'custom_alias', 'created_at', 'daily_clicks']
        read_only_fields = ['short_code', 'clicks', 'created_at']
    
    def get_short_url(self, obj):
        """Generate full short URL"""
        request = self.context.get('request')
        if request:
            return request.build_absolute_uri(f'/{obj.short_code}')
        return f"http://localhost:8000/{obj.short_code}"
    
    def get_daily_clicks(self, obj):
        """Get clicks grouped by day for the last 30 days"""
        clicks_by_day = (
            ClickAnalytics.objects
            .filter(link=obj)
            .annotate(date=TruncDate('clicked_at'))
            .values('date')
            .annotate(count=Count('id'))
            .order_by('date')
        )
        
        return [
            {
                'date': click['date'].strftime('%Y-%m-%d'),
                'clicks': click['count']
            }
            for click in clicks_by_day
        ]


class CreateLinkSerializer(serializers.Serializer):
    long_url = serializers.URLField(max_length=2048, required=True)
    custom_alias = serializers.CharField(
        max_length=20, 
        required=False, 
        allow_blank=True
    )
    
    def validate_long_url(self, value):
        """Ensure URL is valid"""
        if not value.startswith(('http://', 'https://')):
            raise serializers.ValidationError(
                "URL must start with http:// or https://"
            )
        return value
    
    def validate_custom_alias(self, value):
        """Validate custom alias if provided"""
        if value:
            is_valid, error = validate_custom_alias(value)
            if not is_valid:
                raise serializers.ValidationError(error)
        return value
    
    def create(self, validated_data):
        """Create a new short link"""
        long_url = validated_data['long_url']
        custom_alias = validated_data.get('custom_alias', '').strip()
        
        # Use custom alias or generate short code
        if custom_alias:
            short_code = custom_alias
            is_custom = True
        else:
            short_code = generate_short_code()
            is_custom = False
        
        # Create the link
        link = Link.objects.create(
            long_url=long_url,
            short_code=short_code,
            custom_alias=is_custom
        )
        
        return link
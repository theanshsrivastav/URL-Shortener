from django.db import models

# Create your models here.
from django.db import models
from django.utils import timezone
import string
import random


class Link(models.Model):
    """
    Model to store shortened URLs with analytics
    """
    long_url = models.URLField(max_length=2048, db_index=True)
    short_code = models.CharField(max_length=10, unique=True, db_index=True)
    custom_alias = models.BooleanField(default=False)
    clicks = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['short_code']),
            models.Index(fields=['-created_at']),
        ]
    
    def __str__(self):
        return f"{self.short_code} -> {self.long_url[:50]}"
    
    def increment_clicks(self):
        """Increment click count and create analytics record"""
        self.clicks += 1
        self.save(update_fields=['clicks'])
        
        # Create click analytics record
        ClickAnalytics.objects.create(link=self)


class ClickAnalytics(models.Model):
    """
    Track individual clicks for analytics
    """
    link = models.ForeignKey(Link, on_delete=models.CASCADE, related_name='click_records')
    clicked_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-clicked_at']
        indexes = [
            models.Index(fields=['link', '-clicked_at']),
        ]
    
    def __str__(self):
        return f"Click on {self.link.short_code} at {self.clicked_at}"
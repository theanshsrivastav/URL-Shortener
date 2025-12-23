"""
URL configuration for URL_Shortener_backend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from links.views import redirect_view

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # Include links app URLs (API endpoints)
    path('', include('links.urls')),
    
    # Redirect endpoint - must be last to catch all short codes
    # This handles /{short_code} redirects
    path('<str:short_code>/', redirect_view, name='redirect'),
]

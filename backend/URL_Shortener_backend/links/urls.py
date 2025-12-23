from django.urls import path
from . import views

app_name = 'links'

urlpatterns = [
    # API endpoints
    path('api/links/', views.LinkListView.as_view(), name='link-list'),
    path('api/links/create/', views.LinkCreateView.as_view(), name='link-create'),
    path('api/links/<str:short_code>/', views.LinkDetailView.as_view(), name='link-detail'),
    path('api/links/<str:short_code>/delete/', views.delete_link_view, name='link-delete'),
]
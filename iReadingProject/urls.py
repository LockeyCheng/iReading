from django.conf import settings
from django.views.decorators.cache import cache_page
from django.urls import path, include, re_path
from base import views as base_views

urlpatterns = [
    path('api/', include('accounts.urls')),
    path('api/', include('funcs.urls')),
    path('', cache_page(settings.PAGE_CACHE_SECONDS)(base_views.IndexView.as_view()), name='index'),
    re_path(r'^(?:.*)/?$', base_views.IndexView.as_view()),
]

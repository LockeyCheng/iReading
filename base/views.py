from rest_framework import generics, permissions
from django.views.generic import View
from django.shortcuts import render
from knox.models import AuthToken
from django.middleware.csrf import get_token
class IndexView(View):
    """Render main page."""

    def get(self, request):
        csrf_token = get_token(request)
        """Return html for main application page."""

        return render(request, 'index.html', {'csrf_token': csrf_token})
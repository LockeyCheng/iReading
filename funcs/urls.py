from django.urls import path, include
from .views import PostArticleView, UploadFileView, SpyView, ArticleView
from knox import views as knox_views

urlpatterns = [
  path('', include('knox.urls')),
  path('post_article', PostArticleView.as_view()),
  path('upload', UploadFileView.as_view()),
  path('spygo', SpyView.as_view()),
  path('article', ArticleView.as_view()),
]
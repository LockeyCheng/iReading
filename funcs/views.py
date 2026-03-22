from rest_framework import generics, permissions
from rest_framework.response import Response
from knox.models import AuthToken
from iReadingProject.cleandata.filterWords import outputWords
from iReadingProject.cleandata.spyGo import spyWords
from iReadingProject.settings import STATICFILES_DIRS
import time
import os
import hashlib
from django.views.generic import View
import json
import qrcode

STATIC_ROOT = STATICFILES_DIRS[0]
class PostArticleView(generics.CreateAPIView):
    """Handle post_article POST requests."""
    permission_classes = [permissions.IsAuthenticated,]
    
    def post(self, request, *args, **kwargs):
        data = request.data
        title = data['articleTitle']
        article = data['article']
        title = ('_').join(title.split(' '))
        timeStr = str(time.time())[0:11]+'txt'
        writePath = os.path.join(STATIC_ROOT,'articles/'+title+timeStr)
        with open(writePath, 'w')as fo:
            fo.write(article)
        ret = outputWords(writePath) or {}
        return Response(ret)

class UploadFileView(generics.CreateAPIView):
    """Handle upload POST requests."""
    permission_classes = [permissions.IsAuthenticated,]
    
    def post(self, request, *args, **kwargs):
        # TODO: Implement file upload logic
        return Response({'code': 0, 'message': 'File upload endpoint'})

class SpyView(generics.CreateAPIView):
    """Handle spygo POST requests."""
    permission_classes = [permissions.IsAuthenticated,]
    
    def post(self, request, *args, **kwargs):
        data = request.data
        timeStr = str(time.time())[0:11]
        articleId = hashlib.md5(timeStr.encode('utf8')).hexdigest()
        writePath = os.path.join(STATIC_ROOT,'result/'+str(articleId)+'.json')
        spyWords(data,writePath)
        link = 'https://ereading.github.io/#/article?id='+articleId
        img = qrcode.make(link)
        imgPath = os.path.join(STATIC_ROOT,'qrimg/'+str(articleId)+'.png')
        with open(imgPath,'wb') as fo:
                img.save(fo)
        return Response(
            {'code': 0,'id':articleId}
        )


class ArticleView(generics.CreateAPIView):
    """Handle article POST requests."""
    #permission_classes = [permissions.IsAuthenticated,]
    
    def post(self, request, *args, **kwargs):
        data = request.data
        id = data['id']
        readPath = os.path.join(STATIC_ROOT,'result/'+id+'.json')
        print(readPath)
        data = {}
        try:
            with open(readPath, 'r') as fo:
                data = json.load(fo)
            return Response({'code': 0,'data':data})
        except Exception as e:
            return Response({'code': -1,'info':str(e)})
        
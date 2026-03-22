from rest_framework import generics, permissions
from rest_framework.response import Response
from knox.models import AuthToken
from easyReading.db import *
article_data_tb = db.article_data
article_comment_tb = db.article_comment
dictionary_tb = db.dictionary
words_book_tb = db.words_book
from django.db import models
from django.utils.timezone import now

class Article(models.Model):
    """文章"""
    STATUS_CHOICES = (
        ('d', '草稿'),
        ('p', '发表'),
    )
    COMMENT_STATUS = (
        ('o', '打开'),
        ('c', '关闭'),
    )

    id = models.CharField(max_length=200, unique=True, primary_key=True)
    title = models.CharField(max_length=200)
    pub_time = models.DateTimeField(blank=True, null=True)
    status = models.CharField(max_length=1, choices=STATUS_CHOICES, default='p')
    comment_status = models.CharField(max_length=1, choices=COMMENT_STATUS, default='o')
    views = models.PositiveIntegerField(default=0)
    author = models.CharField( max_length=200)
    category =  models.CharField( max_length=200)
    tags = models.CharField( max_length=200)
    created_time = models.DateTimeField(default=now)
    last_mod_time = models.DateTimeField(default=now)

    def viewed(self):
        self.views += 1
        self.save(update_fields=['views'])
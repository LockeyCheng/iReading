from django.shortcuts import render
from django.http import HttpResponse
from .models import Book

def home(request):
    return HttpResponse("欢迎来到 iReading 图书管理系统！")

def book_list(request):
    books = Book.objects.all()
    return render(request, 'books/book_list.html', {'books': books})

def add_book(request):
    if request.method == 'POST':
        title = request.POST.get('title')
        author = request.POST.get('author')
        description = request.POST.get('description')
        
        if title and author:
            Book.objects.create(
                title=title,
                author=author,
                description=description
            )
            return HttpResponse("图书添加成功！")
    
    return render(request, 'books/add_book.html')

#!/bin/bash

echo "启动 iReading Django 应用..."
echo "=============================="

# 检查是否安装了 Django
if ! python3 -c "import django" &> /dev/null; then
    echo "正在安装 Django..."
    pip3 install django
fi

# 运行数据库迁移
echo "运行数据库迁移..."
python3 manage.py migrate

# 启动开发服务器
echo "启动开发服务器..."
echo ""
echo "📚 iReading 图书管理系统"
echo "=============================="
echo "访问地址:"
echo "- 首页: http://localhost:8000/"
echo "- 图书列表: http://localhost:8000/books/"
echo "- 添加图书: http://localhost:8000/books/add/"
echo "- 管理后台: http://localhost:8000/admin/"
echo ""
echo "管理后台登录信息:"
echo "- 用户名: admin"
echo "- 密码: admin123"
echo ""
echo "按 Ctrl+C 停止服务器"
echo "=============================="

python3 manage.py runserver
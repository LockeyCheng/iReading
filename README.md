# iReading - 简单的 Django 图书管理系统

这是一个使用 Django 框架创建的简单图书管理系统。

## 功能特性

- 📚 图书列表展示
- ➕ 添加新图书
- 🔍 后台管理界面
- 📱 响应式设计

## 项目结构

```
iReading/
├── manage.py              # Django 管理脚本
├── db.sqlite3            # SQLite 数据库
├── iReadingProject/      # 项目配置
│   ├── __init__.py
│   ├── settings.py      # 项目设置
│   ├── urls.py          # URL 路由
│   └── wsgi.py
├── books/               # 图书应用
│   ├── migrations/      # 数据库迁移
│   ├── templates/       # 模板文件
│   │   └── books/
│   │       ├── book_list.html
│   │       └── add_book.html
│   ├── __init__.py
│   ├── admin.py        # 后台管理配置
│   ├── apps.py
│   ├── models.py       # 数据模型
│   ├── tests.py
│   ├── urls.py         # 应用 URL
│   └── views.py        # 视图函数
└── README.md           # 本文件
```

## 安装和运行

### 1. 安装依赖
```bash
pip install django
```

### 2. 运行数据库迁移
```bash
python manage.py migrate
```

### 3. 创建超级用户（可选）
```bash
python manage.py createsuperuser
```
用户名：admin
密码：admin123

### 4. 启动开发服务器
```bash
python manage.py runserver 8001
```

## 访问地址

- 首页：http://localhost:8001/
- 图书列表：http://localhost:8001/books/
- 添加图书：http://localhost:8001/books/add/
- 后台管理：http://localhost:8001/admin/

## 使用说明

### 添加图书
1. 访问 "添加图书" 页面
2. 填写书名、作者和简介
3. 点击 "添加图书" 按钮

### 查看图书
1. 访问 "图书列表" 页面
2. 查看所有已添加的图书
3. 每本书显示书名、作者、简介和添加时间

### 后台管理
1. 访问 http://localhost:8001/admin/
2. 使用超级用户账号登录
3. 可以管理图书数据

## 技术栈

- **后端框架**: Django 4.2.29
- **数据库**: SQLite3
- **前端**: HTML5 + CSS3
- **模板引擎**: Django Templates

## 下一步开发建议

1. 添加图书编辑和删除功能
2. 实现图书分类和标签
3. 添加用户认证系统
4. 实现图书搜索功能
5. 添加借阅管理功能
6. 集成 REST API

## 注意事项

- 这是一个简单的演示项目，适合学习和原型开发
- 生产环境需要配置更安全的设置
- 建议使用 PostgreSQL 或 MySQL 替代 SQLite
- 需要添加适当的错误处理和表单验证
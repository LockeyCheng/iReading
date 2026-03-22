"""
自定义中间件，为 API 端点禁用 CSRF 保护
"""

from django.utils.deprecation import MiddlewareMixin

class DisableCSRFForAPI(MiddlewareMixin):
    """
    为所有以 /api/ 开头的请求禁用 CSRF 保护
    """
    
    def process_request(self, request):
        # 检查请求路径是否以 /api/ 开头
        if request.path.startswith('/api/'):
            # 设置一个标志，告诉 CsrfViewMiddleware 跳过 CSRF 检查
            setattr(request, '_dont_enforce_csrf_checks', True)
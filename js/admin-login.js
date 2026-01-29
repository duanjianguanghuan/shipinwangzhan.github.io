// 管理员登录脚本
class AdminLogin {
    constructor() {
        this.apiService = window.apiService || new ApiService();
        this.init();
    }

    // 初始化
    init() {
        this.checkAdminStatus();
        this.bindEvents();
    }

    // 检查管理员状态
    checkAdminStatus() {
        if (this.apiService.isAdminLoggedIn()) {
            window.location.href = 'admin.html';
        }
    }

    // 绑定事件
    bindEvents() {
        const loginForm = document.getElementById('login-form');
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
    }

    // 处理登录
    handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorElement = document.getElementById('login-error');

        errorElement.textContent = '';

        if (!username || !password) {
            errorElement.textContent = '请输入用户名和密码';
            return;
        }

        const success = this.apiService.login(username, password);
        if (success) {
            window.location.href = 'admin.html';
        } else {
            errorElement.textContent = '用户名或密码错误';
        }
    }
}

// 初始化登录模块
window.addEventListener('DOMContentLoaded', () => {
    new AdminLogin();
});
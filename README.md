# 视频播放网站

## 项目介绍
这是一个功能完整的简洁版视频播放网站，包含用户端和管理员端，支持视频播放、管理和实时数据同步。

## 核心功能

### 1. 用户端
- 视频列表展示
- 视频播放功能
- 视频播放进度记忆
- 响应式设计，支持PC端和移动端

### 2. 管理员端
- 管理员登录认证（用户名：admin，密码：admin123）
- 视频上传功能
- 视频管理（编辑、删除）
- 实时数据同步

### 3. 技术特点
- 纯前端实现，无需后端服务器
- 使用localStorage存储数据
- 实时数据通信机制
- 响应式设计
- 性能优化

## 快速开始

### 本地运行
1. 克隆项目到本地
2. 直接在浏览器中打开 `index.html` 文件
3. 访问 `admin-login.html` 登录管理后台

### 部署到GitHub Pages
1. 安装Git（访问 [Git官网](https://git-scm.com/downloads) 下载并安装）
2. 创建GitHub仓库，名称设置为 `shipinwangzhan.github.io`
3. 初始化本地仓库并推送

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/shipinwangzhan.github.io.git
git push -u origin main
```

4. 配置GitHub Pages
   - 进入仓库设置
   - 找到GitHub Pages设置
   - 选择main分支作为源
   - 保存设置

5. 访问 `https://shipinwangzhan.github.io` 查看部署效果

## 项目结构

```
├── api/             # API服务
│   └── api.js       # 数据管理和API实现
├── css/             # 样式文件
│   └── style.css    # 响应式样式
├── js/              # JavaScript脚本
│   ├── main.js      # 用户端脚本
│   ├── admin.js     # 管理员端脚本
│   └── admin-login.js # 登录脚本
├── data/            # 数据文件
│   └── videos.json  # 初始视频数据
├── index.html       # 用户端首页
├── admin-login.html # 管理员登录页
├── admin.html       # 管理员后台页
└── README.md        # 项目说明
```

## 使用说明

### 1. 管理员登录
- 访问 `admin-login.html`
- 用户名：admin
- 密码：admin123

### 2. 视频管理
- 登录后进入管理后台
- 填写视频名称、链接和描述
- 点击"上传视频"按钮
- 在视频列表中可编辑或删除视频

### 3. 视频播放
- 在首页浏览视频列表
- 点击视频卡片进入播放页面
- 视频会自动保存播放进度
- 刷新页面后会恢复上次播放位置

## 技术实现

### 1. 数据存储
- 使用localStorage存储视频数据和管理员状态
- 支持数据持久化

### 2. 实时通信
- 使用localStorage的storage事件实现页面间数据同步
- 管理员端操作实时反映到用户端

### 3. 性能优化
- 图片懒加载
- 事件委托
- 节流处理
- 错误处理

### 4. 安全性
- 管理员登录认证
- 视频链接验证
- 权限控制

## 注意事项

1. **GitHub Pages限制**：GitHub Pages是静态网站托管服务，本项目使用纯前端实现，完全兼容

2. **localStorage限制**：
   - 存储在浏览器本地，不同浏览器之间数据不共享
   - 同一浏览器的不同标签页共享数据
   - 存储容量限制约为5MB

3. **视频链接**：
   - 请使用支持跨域的视频链接
   - 建议使用公共CDN或支持CORS的视频源
   - 支持MP4、WebM等常见视频格式

4. **安全性**：
   - 本项目为演示版本，使用了简单的认证机制
   - 生产环境建议使用更安全的认证方式

## 故障排除

### 1. 页面无法访问
- 检查GitHub Pages配置是否正确
- 检查仓库名称是否正确
- 等待几分钟后再次访问（GitHub Pages部署需要时间）

### 2. 视频无法播放
- 检查视频链接是否有效
- 检查视频链接是否支持跨域访问
- 检查浏览器控制台是否有错误信息

### 3. 数据不同步
- 确保在同一浏览器的不同标签页中测试
- 检查浏览器控制台是否有错误信息
- 尝试清除浏览器缓存后重新测试

### 4. 管理员登录失败
- 确保使用正确的账号密码
- 检查浏览器是否支持localStorage
- 尝试清除浏览器缓存后重新测试

## 浏览器兼容性

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 许可证

本项目采用MIT许可证。

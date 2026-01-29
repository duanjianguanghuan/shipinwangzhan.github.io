# GitHub Pages部署详细指南

## 1. 安装Git

### Windows系统
1. 访问 [Git官网](https://git-scm.com/downloads)
2. 点击"Windows"下载最新版本的Git
3. 运行下载的安装程序
4. 按照安装向导的提示进行操作，建议使用默认设置
5. 确保选中"Git Bash Here"选项
6. 安装完成后，打开命令提示符，执行 `git --version` 验证安装成功

### macOS系统
1. 访问 [Git官网](https://git-scm.com/downloads)
2. 点击"macOS"下载最新版本的Git
3. 运行下载的安装程序
4. 按照安装向导的提示进行操作
5. 安装完成后，打开终端，执行 `git --version` 验证安装成功

### Linux系统
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install git

# Fedora/CentOS
sudo dnf install git
# 或
sudo yum install git

# 验证安装
git --version
```

## 2. 创建GitHub仓库

1. 登录 [GitHub](https://github.com/)
2. 点击右上角的"+"按钮，选择"New repository"
3. **仓库名称**：必须设置为 `shipinwangzhan.github.io`
4. **仓库类型**：选择"Public"（公开仓库）
5. **初始化选项**：保持默认，不需要初始化README文件
6. 点击"Create repository"按钮创建仓库

## 3. 配置Git

在命令提示符或终端中执行以下命令：

```bash
# 配置用户名
git config --global user.name "Your Name"

# 配置邮箱
git config --global user.email "your.email@example.com"

# 启用颜色输出
git config --global color.ui true
```

## 4. 初始化本地仓库并推送

在项目根目录执行以下命令：

```bash
# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交初始代码
git commit -m "Initial commit"

# 关联远程仓库（将your-username替换为你的GitHub用户名）
git remote add origin https://github.com/your-username/shipinwangzhan.github.io.git

# 推送代码到远程仓库
git push -u origin main
```

## 5. 配置GitHub Pages

1. 进入GitHub仓库页面
2. 点击"Settings"选项卡
3. 在左侧菜单中找到"Pages"
4. 在"Source"部分，选择"main"分支
5. 点击"Save"按钮保存设置
6. 等待几分钟后，页面会显示部署成功的消息
7. 访问 `https://shipinwangzhan.github.io` 查看部署效果

## 6. 验证部署

### 功能测试

1. **用户端测试**：
   - 访问 `https://shipinwangzhan.github.io`
   - 检查视频列表是否正常显示
   - 点击视频卡片，测试视频播放功能
   - 测试视频播放进度记忆功能
   - 测试响应式布局（在不同设备上查看）

2. **管理员端测试**：
   - 访问 `https://shipinwangzhan.github.io/admin-login.html`
   - 使用默认账号登录（用户名：admin，密码：admin123）
   - 测试视频上传功能
   - 测试视频编辑和删除功能
   - 测试实时数据同步（同时打开用户端，观察数据变化）

### 性能测试

1. **加载速度测试**：
   - 使用浏览器开发者工具的Network面板测试页面加载速度
   - 检查资源加载顺序和大小

2. **播放流畅度测试**：
   - 测试视频播放是否流畅
   - 检查视频加载速度

3. **实时通信测试**：
   - 测试管理员端操作到用户端显示的延迟
   - 确保数据同步无卡顿

## 7. 故障排除

### 常见问题

1. **页面无法访问**
   - 检查GitHub Pages配置是否正确
   - 检查仓库名称是否正确（必须为 `shipinwangzhan.github.io`）
   - 等待几分钟后再次访问（GitHub Pages部署需要时间）

2. **视频无法播放**
   - 检查视频链接是否有效
   - 检查视频链接是否支持跨域访问
   - 检查浏览器控制台是否有错误信息

3. **数据不同步**
   - 确保在同一浏览器的不同标签页中测试
   - 检查浏览器控制台是否有错误信息
   - 尝试清除浏览器缓存后重新测试

4. **管理员登录失败**
   - 确保使用正确的账号密码（用户名：admin，密码：admin123）
   - 检查浏览器是否支持localStorage
   - 尝试清除浏览器缓存后重新测试

## 8. 性能优化建议

1. **图片优化**：
   - 使用适当尺寸的图片
   - 压缩图片文件大小
   - 实现图片懒加载

2. **代码优化**：
   - 减少JavaScript文件大小
   - 优化DOM操作
   - 使用事件委托

3. **资源加载**：
   - 合理安排资源加载顺序
   - 使用浏览器缓存
   - 减少HTTP请求

4. **视频优化**：
   - 使用适当格式的视频
   - 实现视频预加载
   - 优化视频播放器设置

## 9. 部署成功标志

1. ✅ 仓库名称正确设置为 `shipinwangzhan.github.io`
2. ✅ GitHub Pages部署成功
3. ✅ 访问 `https://shipinwangzhan.github.io` 能正常打开
4. ✅ 视频播放功能正常
5. ✅ 管理员后台能正常登录和操作
6. ✅ 实时数据同步功能正常
7. ✅ 响应式设计在不同设备上正常显示
8. ✅ 页面加载速度快，无卡顿

## 10. 后续维护

1. **更新内容**：
   ```bash
   git add .
   git commit -m "Update content"
   git push
   ```

2. **备份数据**：
   - 定期导出localStorage中的数据
   - 保存重要视频链接

3. **安全维护**：
   - 定期更新管理员密码
   - 检查视频链接有效性

## 11. 技术支持

如果在部署过程中遇到任何问题，请参考以下资源：

- [GitHub Pages文档](https://docs.github.com/cn/pages)
- [Git官方文档](https://git-scm.com/doc)
- [MDN Web Docs](https://developer.mozilla.org/zh-CN/)

或者联系项目维护者获取帮助。

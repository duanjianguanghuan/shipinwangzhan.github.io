// 管理员后台脚本
class AdminApp {
    constructor() {
        this.apiService = window.apiService || new ApiService();
        this.init();
    }

    // 初始化应用
    init() {
        this.checkAdminStatus();
        this.loadVideos();
        this.bindEvents();
    }

    // 检查管理员状态
    checkAdminStatus() {
        if (!this.apiService.isAdminLoggedIn()) {
            window.location.href = 'admin-login.html';
        }
    }

    // 加载视频列表
    loadVideos() {
        const videos = this.apiService.getVideos();
        const videoContainer = document.getElementById('admin-video-container');
        videoContainer.innerHTML = '';

        videos.forEach(video => {
            const videoCard = this.createAdminVideoCard(video);
            videoContainer.appendChild(videoCard);
        });
    }

    // 创建管理员视频卡片
    createAdminVideoCard(video) {
        const card = document.createElement('div');
        card.className = 'video-card';
        card.innerHTML = `
            <div class="video-thumbnail">
                <img src="${video.thumbnail || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=video%20thumbnail%20placeholder&image_size=landscape_16_9'}" alt="${video.name}">
                <div class="video-duration">00:00</div>
            </div>
            <div class="video-info">
                <h3 class="video-title">${video.name}</h3>
                <p class="video-description">${video.description || '暂无描述'}</p>
                <div class="video-stats">
                    <span>ID: ${video.id}</span>
                    <span>上传: ${new Date().toLocaleDateString()}</span>
                </div>
                <div class="admin-actions">
                    <button class="edit-btn" data-id="${video.id}">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                        编辑
                    </button>
                    <button class="delete-btn" data-id="${video.id}">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            <line x1="10" y1="11" x2="10" y2="17"/>
                            <line x1="14" y1="11" x2="14" y2="17"/>
                        </svg>
                        删除
                    </button>
                </div>
            </div>
        `;

        // 绑定编辑按钮事件
        card.querySelector('.edit-btn').addEventListener('click', () => {
            this.editVideo(video.id);
        });

        // 绑定删除按钮事件
        card.querySelector('.delete-btn').addEventListener('click', () => {
            this.deleteVideo(video.id);
        });

        return card;
    }

    // 绑定事件
    bindEvents() {
        // 上传表单事件
        const uploadForm = document.getElementById('upload-form');
        uploadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleUpload();
        });

        // 退出登录事件
        document.getElementById('logout-btn').addEventListener('click', () => {
            this.apiService.logout();
            window.location.href = 'index.html';
        });
    }

    // 处理视频上传
    handleUpload() {
        const videoName = document.getElementById('video-name').value;
        const videoUrl = document.getElementById('video-url').value;
        const videoDescription = document.getElementById('video-description').value;
        const messageElement = document.getElementById('upload-message');

        messageElement.textContent = '';
        messageElement.className = 'message';

        if (!videoName || !videoUrl) {
            messageElement.textContent = '请填写视频名称和链接';
            messageElement.className = 'message error';
            return;
        }

        // 验证视频链接
        if (!this.apiService.validateVideoUrl(videoUrl)) {
            messageElement.textContent = '请输入有效的视频链接';
            messageElement.className = 'message error';
            return;
        }

        // 创建视频对象
        const video = {
            name: videoName,
            url: videoUrl,
            description: videoDescription,
            thumbnail: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=video%20thumbnail%20for%20${encodeURIComponent(videoName)}&image_size=square`
        };

        // 上传视频
        this.apiService.addVideo(video);

        // 显示成功消息
        messageElement.textContent = '视频上传成功';
        messageElement.className = 'message success';

        // 重置表单
        document.getElementById('upload-form').reset();

        // 重新加载视频列表
        this.loadVideos();

        // 3秒后清除消息
        setTimeout(() => {
            messageElement.textContent = '';
            messageElement.className = 'message';
        }, 3000);
    }

    // 编辑视频
    editVideo(videoId) {
        const video = this.apiService.getVideo(videoId);
        if (video) {
            const newName = prompt('请输入新的视频名称:', video.name);
            const newUrl = prompt('请输入新的视频链接:', video.url);
            const newDescription = prompt('请输入新的视频描述:', video.description);

            if (newName && newUrl) {
                // 验证视频链接
                if (!this.apiService.validateVideoUrl(newUrl)) {
                    alert('请输入有效的视频链接');
                    return;
                }

                const updatedVideo = {
                    name: newName,
                    url: newUrl,
                    description: newDescription || video.description,
                    thumbnail: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=video%20thumbnail%20for%20${encodeURIComponent(newName)}&image_size=square`
                };

                this.apiService.updateVideo(videoId, updatedVideo);
                this.loadVideos();
            }
        }
    }

    // 删除视频
    deleteVideo(videoId) {
        if (confirm('确定要删除这个视频吗？')) {
            const success = this.apiService.deleteVideo(videoId);
            if (success) {
                this.loadVideos();
            } else {
                alert('删除失败，请重试');
            }
        }
    }
}

// 初始化应用
window.addEventListener('DOMContentLoaded', () => {
    new AdminApp();
});
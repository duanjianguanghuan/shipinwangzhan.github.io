// 用户端主脚本
class VideoPlayerApp {
    constructor() {
        this.apiService = window.apiService || new ApiService();
        this.currentVideo = null;
        this.init();
    }

    // 初始化应用
    init() {
        this.loadVideos();
        this.bindEvents();
        this.checkAdminStatus();
        this.setupRealTimeSync();
    }

    // 加载视频列表
    loadVideos() {
        try {
            const videos = this.apiService.getVideos();
            const videoContainer = document.getElementById('video-container');
            if (!videoContainer) return;
            
            // 显示加载动画
            videoContainer.innerHTML = '<div class="loading-container" style="grid-column: 1 / -1; text-align: center; padding: 2rem;"><div class="loading"></div><p style="margin-top: 1rem; color: var(--text-secondary);">加载中...</p></div>';

            // 模拟加载延迟，提升用户体验
            setTimeout(() => {
                videoContainer.innerHTML = '';

                if (videos.length === 0) {
                    videoContainer.innerHTML = '<p class="no-videos">暂无视频内容</p>';
                    return;
                }

                videos.forEach((video, index) => {
                    setTimeout(() => {
                        const videoCard = this.createVideoCard(video);
                        videoContainer.appendChild(videoCard);
                    }, index * 100); // 每个卡片延迟100ms，创建动画效果
                });
            }, 300);
        } catch (error) {
            console.error('加载视频列表失败:', error);
            const videoContainer = document.getElementById('video-container');
            if (videoContainer) {
                videoContainer.innerHTML = '<p class="no-videos" style="color: #e74c3c;">加载失败，请刷新页面重试</p>';
            }
        }
    }

    // 创建视频卡片
    createVideoCard(video) {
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
                    <span>播放: 0</span>
                    <span>上传: ${new Date().toLocaleDateString()}</span>
                </div>
                <button class="play-btn" data-id="${video.id}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="5 3 19 12 5 21 5 3"/>
                    </svg>
                    播放视频
                </button>
            </div>
        `;

        // 绑定播放按钮事件
        card.querySelector('.play-btn').addEventListener('click', () => {
            this.playVideo(video.id);
        });

        // 绑定卡片点击事件
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.play-btn')) {
                this.playVideo(video.id);
            }
        });

        return card;
    }

    // 播放视频
    playVideo(videoId) {
        const video = this.apiService.getVideo(videoId);
        if (video) {
            this.currentVideo = video;
            this.showPlayer();
            this.loadVideoToPlayer(video);
        }
    }

    // 显示播放器
    showPlayer() {
        document.getElementById('video-list').style.display = 'none';
        document.getElementById('video-player').style.display = 'block';
    }

    // 隐藏播放器，返回列表
    hidePlayer() {
        document.getElementById('video-player').style.display = 'none';
        document.getElementById('video-list').style.display = 'block';
        this.currentVideo = null;
    }

    // 加载视频到播放器
    loadVideoToPlayer(video) {
        const videoElement = document.getElementById('main-video');
        const titleElement = document.getElementById('current-video-title');
        const descriptionElement = document.getElementById('video-description');
        const statsElement = document.getElementById('video-stats');
        const dateElement = document.getElementById('video-date');

        titleElement.textContent = video.name;
        descriptionElement.textContent = video.description || '暂无描述';
        if (statsElement) statsElement.textContent = '播放: 0';
        if (dateElement) dateElement.textContent = '上传: ' + new Date().toLocaleDateString();
        videoElement.src = video.url;

        // 加载播放进度
        this.loadPlaybackProgress(video.id, videoElement);

        // 监听播放进度
        videoElement.addEventListener('timeupdate', () => {
            this.savePlaybackProgress(video.id, videoElement.currentTime);
        });

        // 计算视频时长
        videoElement.addEventListener('loadedmetadata', () => {
            const duration = videoElement.duration;
            if (duration) {
                const minutes = Math.floor(duration / 60);
                const seconds = Math.floor(duration % 60);
                const durationString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                // 更新视频卡片中的时长
                const durationElements = document.querySelectorAll('.video-duration');
                durationElements.forEach(el => {
                    if (el.closest('.video-card').querySelector('.play-btn[data-id="' + video.id + '"]')) {
                        el.textContent = durationString;
                    }
                });
            }
        });
    }

    // 保存播放进度
    savePlaybackProgress(videoId, currentTime) {
        try {
            const progressData = JSON.parse(localStorage.getItem('playbackProgress') || '{}');
            progressData[videoId] = currentTime;
            localStorage.setItem('playbackProgress', JSON.stringify(progressData));
        } catch (error) {
            console.error('保存播放进度失败:', error);
        }
    }

    // 加载播放进度
    loadPlaybackProgress(videoId, videoElement) {
        try {
            const progressData = JSON.parse(localStorage.getItem('playbackProgress') || '{}');
            if (progressData[videoId]) {
                videoElement.currentTime = progressData[videoId];
            }
        } catch (error) {
            console.error('加载播放进度失败:', error);
        }
    }

    // 绑定事件
    bindEvents() {
        // 返回按钮事件
        document.getElementById('back-btn').addEventListener('click', () => {
            this.hidePlayer();
        });

        // 管理后台链接事件
        document.getElementById('admin-link').addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'admin-login.html';
        });
    }

    // 检查管理员状态
    checkAdminStatus() {
        if (this.apiService.isAdminLoggedIn()) {
            document.getElementById('admin-link').style.display = 'inline';
        }
    }

    // 实时更新视频列表
    updateVideoList() {
        this.loadVideos();
    }

    // 监听存储事件，实现实时数据同步
    setupRealTimeSync() {
        window.addEventListener('storage', (e) => {
            if (e.key === 'videoData') {
                this.apiService.loadData();
                this.updateVideoList();
            }
        });
    }
}

// 初始化应用
window.addEventListener('DOMContentLoaded', () => {
    new VideoPlayerApp();
});
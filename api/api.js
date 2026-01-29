// 模拟API服务
class ApiService {
    constructor() {
        this.videos = [];
        this.admin = null;
        this.loadData();
    }

    // 加载数据
    loadData() {
        try {
            const data = JSON.parse(localStorage.getItem('videoData'));
            if (data) {
                this.videos = data.videos;
                this.admin = data.admin;
            } else {
                // 初始数据
                this.videos = [
                    {
                        id: "1",
                        name: "示例视频 1",
                        url: "https://www.w3schools.com/html/mov_bbb.mp4",
                        description: "这是一个示例视频，用于测试视频播放功能。",
                        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=video%20thumbnail%20example%201&image_size=square"
                    },
                    {
                        id: "2",
                        name: "示例视频 2",
                        url: "https://www.w3schools.com/html/mov_bbb.mp4",
                        description: "这是第二个示例视频，展示视频列表功能。",
                        thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=video%20thumbnail%20example%202&image_size=square"
                    }
                ];
                this.admin = {
                    username: "admin",
                    password: "admin123"
                };
                this.saveData();
            }
        } catch (error) {
            console.error('加载数据失败:', error);
        }
    }

    // 保存数据
    saveData() {
        try {
            localStorage.setItem('videoData', JSON.stringify({
                videos: this.videos,
                admin: this.admin
            }));
        } catch (error) {
            console.error('保存数据失败:', error);
        }
    }

    // 获取视频列表
    getVideos() {
        return this.videos;
    }

    // 获取单个视频
    getVideo(id) {
        return this.videos.find(video => video.id === id);
    }

    // 添加视频
    addVideo(video) {
        const newVideo = {
            id: Date.now().toString(),
            ...video
        };
        this.videos.push(newVideo);
        this.saveData();
        return newVideo;
    }

    // 更新视频
    updateVideo(id, videoData) {
        const index = this.videos.findIndex(video => video.id === id);
        if (index !== -1) {
            this.videos[index] = { ...this.videos[index], ...videoData };
            this.saveData();
            return this.videos[index];
        }
        return null;
    }

    // 删除视频
    deleteVideo(id) {
        const index = this.videos.findIndex(video => video.id === id);
        if (index !== -1) {
            this.videos.splice(index, 1);
            this.saveData();
            return true;
        }
        return false;
    }

    // 管理员登录
    login(username, password) {
        if (username === this.admin.username && password === this.admin.password) {
            localStorage.setItem('adminLoggedIn', 'true');
            return true;
        }
        return false;
    }

    // 管理员登出
    logout() {
        localStorage.removeItem('adminLoggedIn');
    }

    // 检查管理员是否登录
    isAdminLoggedIn() {
        return localStorage.getItem('adminLoggedIn') === 'true';
    }

    // 验证视频链接
    validateVideoUrl(url) {
        try {
            const parsedUrl = new URL(url);
            return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
        } catch {
            return false;
        }
    }
}

// 导出单例实例
const apiService = new ApiService();
if (typeof module !== 'undefined' && module.exports) {
    module.exports = apiService;
} else {
    window.apiService = apiService;
}
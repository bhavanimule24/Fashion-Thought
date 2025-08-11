// Fashion Thoughts - Main JavaScript
class FashionThoughts {
    constructor() {
        this.currentUser = null;
        this.posts = [];
        this.currentCarouselIndex = 0;
        this.isDarkMode = localStorage.getItem('darkMode') === 'true';
        this.apiBaseUrl = 'http://localhost:3000/api';
        this.token = localStorage.getItem('token');
        
        this.init();
    }

    async init() {
        this.setupEventListeners();
        await this.loadPostsFromBackend();
        this.setupLinkedInPostCreation();
        await this.checkAuthStatus();
        this.setupProfileDropdown();
        this.setupNotificationsTabs();
        this.setupMessaging();
        this.setupScrollBehavior();
        this.setupProfilePhotoModal();
        this.setupMediaPicker();
    }

    setupEventListeners() {
        // Auth modal
        document.getElementById('userMenu').addEventListener('click', () => this.showAuthModal());
        document.getElementById('closeAuthModal').addEventListener('click', () => this.hideAuthModal());

        // Auth tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchAuthTab(e));
        });

        // Auth forms
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerForm').addEventListener('submit', (e) => this.handleRegister(e));

        // Create post
        document.getElementById('startPostInput').addEventListener('click', () => this.showCreatePostModal());
        document.getElementById('closePostModal').addEventListener('click', () => this.hideCreatePostModal());
        document.getElementById('cancelPost').addEventListener('click', () => this.hideCreatePostModal());
        document.getElementById('createPostForm').addEventListener('submit', (e) => this.handleCreatePost(e));

        // Profile modal
        document.getElementById('userMenu').addEventListener('click', () => this.showProfileModal());
        document.getElementById('closeProfileModal').addEventListener('click', () => this.hideProfileModal());

        // Media preview
        document.getElementById('postMedia').addEventListener('change', (e) => this.handleMediaPreview(e));

        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => this.handleSearch(e));

        // Connect buttons
        document.querySelectorAll('.connect-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleConnect(e));
        });

        // Apply buttons
        document.querySelectorAll('.apply-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleJobApply(e));
        });

        // Modal backdrop clicks
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });

        // Premium banner close
        document.querySelector('.close-banner').addEventListener('click', () => this.closePremiumBanner());

        // Post action buttons
        document.querySelectorAll('.post-action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handlePostActionBtn(e));
        });
    }

    // API Methods
    async makeApiCall(endpoint, options = {}) {
        const url = `${this.apiBaseUrl}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...(this.token && { 'Authorization': `Bearer ${this.token}` }),
                ...options.headers
            },
            ...options
        };
        
        try {
            const response = await fetch(url, config);
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'API request failed');
            }
            
            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    async loadPostsFromBackend() {
        try {
            const posts = await this.makeApiCall('/posts');
            this.posts = posts.data || [];
            this.renderPosts();
        } catch (error) {
            console.log('Using sample posts as fallback');
            this.loadSamplePosts();
        }
    }

    async handleLogin(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');

        try {
            const response = await this.makeApiCall('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password })
            });

            this.token = response.token;
            this.currentUser = response.user;
            localStorage.setItem('token', this.token);
            localStorage.setItem('user', JSON.stringify(this.currentUser));
            
            this.hideAuthModal();
            this.updateUIForLoggedInUser();
            this.showNotification('Login successful!', 'success');
        } catch (error) {
            this.showNotification(error.message || 'Login failed', 'error');
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const password = formData.get('password');

        try {
            const response = await this.makeApiCall('/auth/register', {
                method: 'POST',
                body: JSON.stringify({ name, email, password })
            });

            this.token = response.token;
            this.currentUser = response.user;
            localStorage.setItem('token', this.token);
            localStorage.setItem('user', JSON.stringify(this.currentUser));
            
            this.hideAuthModal();
            this.updateUIForLoggedInUser();
            this.showNotification('Registration successful!', 'success');
        } catch (error) {
            this.showNotification(error.message || 'Registration failed', 'error');
        }
    }

    async handleCreatePost(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const content = formData.get('content');
        const mediaFile = formData.get('media');

        try {
            const postData = { content };
            
            if (mediaFile && mediaFile.size > 0) {
                const formDataForUpload = new FormData();
                formDataForUpload.append('media', mediaFile);
                formDataForUpload.append('content', content);
                
                const response = await fetch(`${this.apiBaseUrl}/posts`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${this.token}`
                    },
                    body: formDataForUpload
                });
                
                const result = await response.json();
                if (!response.ok) throw new Error(result.message);
                
                this.posts.unshift(result.data);
                this.renderPosts();
            } else {
                const response = await this.makeApiCall('/posts', {
                    method: 'POST',
                    body: JSON.stringify(postData)
                });
                
                this.posts.unshift(response.data);
                this.renderPosts();
            }
            
            this.hideCreatePostModal();
            this.showNotification('Post created successfully!', 'success');
        } catch (error) {
            this.showNotification(error.message || 'Failed to create post', 'error');
        }
    }

    // Premium Banner Management
    closePremiumBanner() {
        const banner = document.querySelector('.premium-banner');
        banner.style.display = 'none';
    }

    // Post Action Buttons
    handlePostActionBtn(e) {
        const action = e.currentTarget.querySelector('span').textContent.toLowerCase();
        switch (action) {
            case 'video':
                this.showNotification('Video feature coming soon!', 'info');
                break;
            case 'photo':
                this.showCreatePostModal();
                break;
            case 'write article':
                this.showNotification('Article writing feature coming soon!', 'info');
                break;
        }
    }

    // Authentication
    async checkAuthStatus() {
        const savedToken = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');
        
        if (savedToken && savedUser) {
            this.token = savedToken;
            this.currentUser = JSON.parse(savedUser);
            
            try {
                // Verify token with backend
                const response = await this.makeApiCall('/auth/me');
                this.currentUser = response.user;
                this.updateUIForLoggedInUser();
            } catch (error) {
                // Token invalid, clear storage
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                this.token = null;
                this.currentUser = null;
            }
        }
    }

    showAuthModal() {
        document.getElementById('authModal').classList.add('active');
    }

    hideAuthModal() {
        document.getElementById('authModal').classList.remove('active');
    }

    switchAuthTab(e) {
        const targetTab = e.target.dataset.tab;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        // Update forms
        document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
        document.getElementById(targetTab + 'Form').classList.add('active');
        
        // Update modal title
        const modalTitle = document.getElementById('modalTitle');
        modalTitle.textContent = targetTab === 'login' ? 'Welcome Back' : 'Join Fashion Thoughts';
    }



    updateUIForLoggedInUser() {
        const userMenu = document.getElementById('userMenu');
        const userAvatar = userMenu.querySelector('.user-avatar');
        const userName = userMenu.querySelector('.user-name');

        userAvatar.src = this.currentUser.avatar;
        userName.textContent = this.currentUser.name;

        // Update user menu click to show profile instead of auth
        userMenu.removeEventListener('click', () => this.showAuthModal());
        userMenu.addEventListener('click', () => this.showProfileModal());
    }

    // Post Management
    showCreatePostModal() {
        if (!this.currentUser) {
            this.showAuthModal();
            return;
        }
        document.getElementById('createPostModal').classList.add('active');
    }

    hideCreatePostModal() {
        document.getElementById('createPostModal').classList.remove('active');
        document.getElementById('createPostForm').reset();
        document.getElementById('mediaPreview').innerHTML = '';
    }



    handleMediaPreview(e) {
        const file = e.target.files[0];
        const preview = document.getElementById('mediaPreview');
        
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                if (file.type.startsWith('image/')) {
                    preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                } else if (file.type.startsWith('video/')) {
                    preview.innerHTML = `<video src="${e.target.result}" controls></video>`;
                }
            };
            reader.readAsDataURL(file);
        } else {
            preview.innerHTML = '';
        }
    }

    loadSamplePosts() {
        this.posts = [
            {
                id: 1,
                user: {
                    name: 'BHAVANI M',
                    profession: 'Fashion Design Student at CMR College',
                    avatar: 'https://via.placeholder.com/48x48/ff6b9d/ffffff?text=B',
                    verified: true,
                    connection: '1st'
                },
                content: '🎨 Just finished my latest mood board for the upcoming collection! The entire mood is to have fun and be as colourful and bright as possible but in a confident and bold manner. ✨ Featuring rainbow stripes, holographic textures, faux fur, and empowering vibes with "GIRLS DO IT BETTER" energy! What do you think about mixing maximalist elements with sustainable materials? #FashionDesign #MoodBoard #BoldFashion #SustainableStyle',
                media: 'https://via.placeholder.com/600x400/ff6b9d/ffffff?text=Fashion+Mood+Board',
                tags: ['fashion', 'moodboard', 'design', 'colorful', 'sustainable'],
                likes: 47,
                comments: 23,
                reposts: 12,
                shares: 18,
                timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
                liked: false
            },
            {
                id: 2,
                user: {
                    name: 'Alex Chen',
                    profession: 'Fashion Photographer & Creative Director',
                    avatar: 'https://via.placeholder.com/48x48/10b981/ffffff?text=A',
                    verified: true,
                    connection: '2nd'
                },
                content: '📸 New fashion photography series: "Green" - Exploring the intersection of nature and urban fashion. This shoot captures the essence of sustainable fashion with natural foliage as the backdrop. The model\'s jewelry and textured grey top create a perfect contrast against the vibrant green leaves. Nature meets couture! 🌿 #FashionPhotography #GreenFashion #SustainableStyle #NatureMeetsFashion',
                media: 'https://via.placeholder.com/600x400/10b981/ffffff?text=Green+Fashion+Photography',
                tags: ['photography', 'fashion', 'green', 'sustainable', 'nature'],
                likes: 89,
                comments: 34,
                reposts: 21,
                shares: 45,
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
                liked: true
            },
            {
                id: 3,
                user: {
                    name: 'Marcus Rodriguez',
                    profession: 'Fashion Designer & Tailor at FBN Studios',
                    avatar: 'https://via.placeholder.com/48x48/8b5cf6/ffffff?text=M',
                    verified: false,
                    connection: '1st'
                },
                content: '🧵 Behind the scenes at FBN Studios! Working on a custom piece with this beautiful paisley fabric. There\'s something magical about the hands-on process of creating fashion - from selecting the perfect fabric to the final stitch. This intricate blue and red paisley pattern is going to be part of our upcoming collection. The attention to detail in textile work is what sets handmade pieces apart! ✂️ #FashionDesign #Handmade #Textiles #BehindTheScenes',
                media: 'https://via.placeholder.com/600x400/8b5cf6/ffffff?text=Sewing+Studio+Work',
                tags: ['fashion', 'handmade', 'textiles', 'sewing', 'design'],
                likes: 156,
                comments: 67,
                reposts: 43,
                shares: 89,
                timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
                liked: false
            },
            {
                id: 4,
                user: {
                    name: 'Sarah Kim',
                    profession: 'Fashion Business Analyst at StyleTech',
                    avatar: 'https://via.placeholder.com/48x48/06b6d4/ffffff?text=S',
                    verified: true,
                    connection: '3rd'
                },
                content: '📊 Analyzing fashion trends and market data today! Working on our Q4 fashion analytics report. The intersection of data and fashion is fascinating - understanding consumer behavior, trend forecasting, and sustainable fashion metrics. This workspace setup helps me stay organized while diving deep into the numbers that drive our industry forward. 📈 #FashionAnalytics #DataDriven #FashionBusiness #TrendAnalysis',
                media: 'https://via.placeholder.com/600x400/06b6d4/ffffff?text=Analytics+Workspace',
                tags: ['analytics', 'fashion', 'business', 'data', 'trends'],
                likes: 73,
                comments: 28,
                reposts: 15,
                shares: 32,
                timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
                liked: true
            },
            {
                id: 5,
                user: {
                    name: 'Jordan Lee',
                    profession: 'Web Designer & Fashion Tech Specialist',
                    avatar: 'https://via.placeholder.com/48x48/f59e0b/ffffff?text=J',
                    verified: false,
                    connection: '2nd'
                },
                content: '💻 Working on a new fashion e-commerce website design! The challenge is creating a digital experience that captures the essence of high-end fashion while maintaining excellent usability. Currently designing the typography system and color palette that will define the brand\'s digital presence. Web design for fashion brands requires a unique balance of aesthetics and functionality. 🎨 #WebDesign #FashionTech #UXDesign #DigitalFashion',
                media: 'https://via.placeholder.com/600x400/f59e0b/ffffff?text=Web+Design+Workspace',
                tags: ['webdesign', 'fashion', 'tech', 'ux', 'digital'],
                likes: 124,
                comments: 45,
                reposts: 31,
                shares: 67,
                timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
                liked: false
            },
            {
                id: 6,
                user: {
                    name: 'Isabella Martinez',
                    profession: 'Fashion Illustrator & Creative Designer',
                    avatar: 'https://via.placeholder.com/48x48/e91e63/ffffff?text=I',
                    verified: true,
                    connection: '1st'
                },
                content: '✏️ Bringing a design to life: The magic of color in fashion illustration! Working on this vibrant red dress sketch - there\'s something so satisfying about watching a design come alive with just a marker and some creativity. The color palette and fabric swatches help me visualize the final piece. Every detail matters in fashion design! 🎨 #FashionIllustration #ColorTheory #DesignProcess #CreativeWork',
                media: 'https://via.placeholder.com/600x400/e91e63/ffffff?text=Fashion+Illustration+Work',
                tags: ['illustration', 'fashion', 'color', 'design', 'creative'],
                likes: 203,
                comments: 89,
                reposts: 67,
                shares: 134,
                timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000), // 10 hours ago
                liked: true
            },
            {
                id: 7,
                user: {
                    name: 'David Park',
                    profession: 'Architectural Designer & Fashion Space Specialist',
                    avatar: 'https://via.placeholder.com/48x48/3f51b5/ffffff?text=D',
                    verified: false,
                    connection: '2nd'
                },
                content: '🏗️ From blueprint to reality: The architectural design process! Working on this modern house concept that seamlessly blends hand-drawn sketches with 3D rendering. The transition from wireframe to photorealistic visualization shows how design evolves from concept to built reality. Architecture and fashion share the same principles of form, function, and beauty! 📐 #Architecture #DesignProcess #3DRendering #ModernDesign',
                media: 'https://via.placeholder.com/600x400/3f51b5/ffffff?text=Architectural+Design+Process',
                tags: ['architecture', 'design', '3d', 'modern', 'blueprint'],
                likes: 167,
                comments: 56,
                reposts: 34,
                shares: 78,
                timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
                liked: false
            },
            {
                id: 8,
                user: {
                    name: 'Emma Thompson',
                    profession: 'Fashion Tech Developer & Digital Designer',
                    avatar: 'https://via.placeholder.com/48x48/009688/ffffff?text=E',
                    verified: true,
                    connection: '3rd'
                },
                content: '💻 Deep dive into fashion tech development! Working on software engineering solutions for the fashion industry. The intersection of technology and fashion is creating incredible opportunities - from AI-powered trend analysis to virtual fitting rooms. Every line of code helps bring innovative fashion experiences to life! 🔧 #FashionTech #SoftwareEngineering #Innovation #DigitalFashion',
                media: 'https://via.placeholder.com/600x400/009688/ffffff?text=Fashion+Tech+Development',
                tags: ['tech', 'fashion', 'software', 'innovation', 'digital'],
                likes: 145,
                comments: 67,
                reposts: 43,
                shares: 89,
                timestamp: new Date(Date.now() - 14 * 60 * 60 * 1000), // 14 hours ago
                liked: true
            }
        ];

        this.renderPosts();
    }

    renderPosts() {
        const container = document.getElementById('postsContainer');
        container.innerHTML = '';

        this.posts.forEach(post => {
            const postElement = this.createPostElement(post);
            container.appendChild(postElement);
        });
    }

    createPostElement(post) {
        const postDiv = document.createElement('div');
        postDiv.className = 'post';
        postDiv.innerHTML = `
            <div class="post-header">
                <img src="${post.user.avatar}" alt="${post.user.name}" class="post-avatar">
                <div class="post-user-info">
                    <h4>
                        ${post.user.name}
                        ${post.user.verified ? '<i class="fas fa-check-circle" style="color: #0a66c2; margin-left: 4px;"></i>' : ''}
                        <span class="connection-type">${post.user.connection}</span>
                    </h4>
                    <span class="profession">${post.user.profession}</span>
                </div>
                <div class="post-options">
                    <span class="post-time">${this.formatTime(post.timestamp)}</span>
                    <button class="post-option-btn">
                        <i class="fas fa-ellipsis-h"></i>
                    </button>
                    <button class="post-close-btn">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
            <div class="post-content">${post.content}</div>
            ${post.media ? `<div class="post-media"><img src="${post.media}" alt="Post media"></div>` : ''}
            ${post.tags.length > 0 ? `
                <div class="post-tags">
                    ${post.tags.map(tag => `<span class="post-tag">#${tag}</span>`).join('')}
                </div>
            ` : ''}
            <div class="post-actions">
                <button class="post-action ${post.liked ? 'liked' : ''}" data-post-id="${post.id}" data-action="like">
                    <i class="fas fa-thumbs-up"></i>
                    <span>${post.likes}</span>
                </button>
                <button class="post-action" data-post-id="${post.id}" data-action="comment">
                    <i class="fas fa-comment"></i>
                    <span>${post.comments}</span>
                </button>
                <button class="post-action" data-post-id="${post.id}" data-action="repost">
                    <i class="fas fa-retweet"></i>
                    <span>${post.reposts}</span>
                </button>
                <button class="post-action" data-post-id="${post.id}" data-action="share">
                    <i class="fas fa-share"></i>
                    <span>${post.shares}</span>
                </button>
            </div>
        `;

        // Add event listeners for post actions
        postDiv.querySelectorAll('.post-action').forEach(btn => {
            btn.addEventListener('click', (e) => this.handlePostAction(e));
        });

        return postDiv;
    }

    handlePostAction(e) {
        const postId = parseInt(e.currentTarget.dataset.postId);
        const action = e.currentTarget.dataset.action;
        const post = this.posts.find(p => p.id === postId);

        if (!post) return;

        switch (action) {
            case 'like':
                if (post.liked) {
                    post.likes--;
                    post.liked = false;
                    e.currentTarget.classList.remove('liked');
                } else {
                    post.likes++;
                    post.liked = true;
                    e.currentTarget.classList.add('liked');
                }
                e.currentTarget.querySelector('span').textContent = post.likes;
                break;
            case 'comment':
                this.showNotification('Comment feature coming soon!', 'info');
                break;
            case 'repost':
                post.reposts++;
                e.currentTarget.querySelector('span').textContent = post.reposts;
                this.showNotification('Post reposted!', 'success');
                break;
            case 'share':
                post.shares++;
                e.currentTarget.querySelector('span').textContent = post.shares;
                this.showNotification('Post shared!', 'success');
                break;
        }
    }

    formatTime(timestamp) {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    }

    // LinkedIn-style Post Creation
    setupLinkedInPostCreation() {
        // This method will handle LinkedIn-style post creation
        console.log('LinkedIn-style post creation setup');
    }

    // Search
    handleSearch(e) {
        const query = e.target.value.toLowerCase();
        const posts = document.querySelectorAll('.post');
        
        posts.forEach(post => {
            const content = post.querySelector('.post-content').textContent.toLowerCase();
            const tags = Array.from(post.querySelectorAll('.post-tag')).map(tag => tag.textContent.toLowerCase());
            const userName = post.querySelector('.post-user-info h4').textContent.toLowerCase();
            
            const matches = content.includes(query) || 
                           tags.some(tag => tag.includes(query)) || 
                           userName.includes(query);
            
            post.style.display = matches ? 'block' : 'none';
        });
    }

    // Connections
    handleConnect(e) {
        const btn = e.currentTarget;
        const userName = btn.closest('.suggested-user').querySelector('.name').textContent;
        
        if (btn.textContent === 'Connect') {
            btn.textContent = 'Pending';
            btn.style.backgroundColor = '#f59e0b';
            this.showNotification(`Connection request sent to ${userName}!`, 'success');
        } else {
            btn.textContent = 'Connect';
            btn.style.backgroundColor = '';
            this.showNotification(`Connection request cancelled`, 'info');
        }
    }

    // Job Applications
    handleJobApply(e) {
        const jobTitle = e.currentTarget.closest('.job-item').querySelector('h4').textContent;
        this.showNotification(`Application submitted for ${jobTitle}!`, 'success');
    }

    // Profile Modal
    showProfileModal() {
        if (!this.currentUser) {
            this.showAuthModal();
            return;
        }
        document.getElementById('profileModal').classList.add('active');
    }

    hideProfileModal() {
        document.getElementById('profileModal').classList.remove('active');
    }

    // Notifications
    showNotifications() {
        this.showNotification('Notifications feature coming soon!', 'info');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">&times;</button>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 3000;
            display: flex;
            align-items: center;
            gap: 8px;
            max-width: 300px;
            animation: slideIn 0.3s ease;
        `;

        // Add to page
        document.body.appendChild(notification);

        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    getNotificationColor(type) {
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#6366f1'
        };
        return colors[type] || '#6366f1';
    }

    // Profile dropdown functionality
    setupProfileDropdown() {
        const profileDropdown = document.querySelector('.nav-profile-dropdown');
        const dropdown = document.querySelector('.profile-dropdown');
        
        if (profileDropdown && dropdown) {
            profileDropdown.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdown.classList.toggle('active');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!profileDropdown.contains(e.target)) {
                    dropdown.classList.remove('active');
                }
            });
        }
    }

    // Notifications tab switching
    setupNotificationsTabs() {
        const tabButtons = document.querySelectorAll('.notifications-tabs .tab-btn');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all tabs
                tabButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked tab
                button.classList.add('active');
                
                // Here you would typically load different content based on the tab
                // For now, we'll just show a simple notification
                this.showNotification('Switched to ' + button.textContent + ' tab', 'info');
            });
        });
    }

    // Messaging functionality
    setupMessaging() {
        const messageCards = document.querySelectorAll('.message-card');
        
        messageCards.forEach(card => {
            card.addEventListener('click', () => {
                // Remove active class from all message cards
                messageCards.forEach(c => c.classList.remove('active'));
                // Add active class to clicked card
                card.classList.add('active');
                
                // Update the messaging center title
                const title = card.querySelector('.message-title').textContent.split(' ')[0];
                const messagingTitle = document.querySelector('.messaging-title');
                if (messagingTitle) {
                    messagingTitle.textContent = title;
                }
            });
        });

        // Messaging tab switching
        const messagingTabs = document.querySelectorAll('.messaging-tabs .tab-btn');
        messagingTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                messagingTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.showNotification('Switched to ' + tab.textContent + ' messages', 'info');
            });
        });
    }

    // Scroll behavior for navbar and messaging widget
    setupScrollBehavior() {
        let lastScrollTop = 0;
        const navbar = document.querySelector('.navbar');
        const messagingWidget = document.querySelector('.messaging-widget');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Navbar behavior
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling down - minimize navbar
                navbar.classList.add('minimized');
            } else if (scrollTop < lastScrollTop) {
                // Scrolling up - show navbar
                navbar.classList.remove('minimized');
            }
            
            // Compact navbar on scroll
            if (scrollTop > 50) {
                navbar.classList.add('compact');
            } else {
                navbar.classList.remove('compact');
            }
            
            // Messaging widget behavior
            if (scrollTop > 200) {
                messagingWidget.classList.add('minimized');
            } else {
                messagingWidget.classList.remove('minimized');
            }
            
            lastScrollTop = scrollTop;
        });
    }

    // Profile Photo Modal functionality
    setupProfilePhotoModal() {
        // Create modal HTML
        const modalHTML = `
            <div class="profile-photo-modal-overlay" id="profilePhotoModal" style="display: none;">
                <div class="profile-photo-modal">
                    <div class="modal-header">
                        <h2 class="modal-title">Profile photo</h2>
                        <button class="close-btn" onclick="closeProfilePhotoModal()">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="profile-photo-section">
                        <div class="profile-photo-upload-area" onclick="openMediaPickerForProfile()">
                            <img 
                                src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face" 
                                alt="Profile Photo" 
                                class="profile-photo-large"
                                id="profilePhotoImage"
                            >
                            <div class="upload-overlay">
                                <i class="fas fa-camera"></i>
                                <span>Click to update photo</span>
                            </div>
                        </div>
                        <div class="visibility-section">
                            <button class="visibility-btn">
                                <i class="fas fa-eye"></i>
                                <span>Anyone</span>
                            </button>
                        </div>
                    </div>
                    <div class="action-buttons">
                        <button class="action-btn" onclick="openMediaPickerForProfile()">
                            <i class="fas fa-pencil"></i>
                            <span>Edit</span>
                        </button>
                        <button class="action-btn" onclick="openMediaPickerForProfile()">
                            <i class="fas fa-camera"></i>
                            <span>Update photo</span>
                        </button>
                        <button class="action-btn">
                            <i class="fas fa-image"></i>
                            <span>Frames</span>
                        </button>
                        <button class="action-btn">
                            <i class="fas fa-trash"></i>
                            <span>Delete</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Add click handlers to profile pictures
        const profilePictures = document.querySelectorAll('.profile-avatar, .user-avatar, .post-avatar');
        profilePictures.forEach(pic => {
            pic.addEventListener('click', () => {
                this.showProfilePhotoModal();
            });
        });
    }

    showProfilePhotoModal() {
        const modal = document.getElementById('profilePhotoModal');
        modal.style.display = 'flex';
        modal.style.animation = 'fadeIn 0.3s ease';
        
        // Debug: Add a visible border to confirm the modal is working
        const uploadArea = modal.querySelector('.profile-photo-upload-area');
        if (uploadArea) {
            uploadArea.style.border = '4px solid #ff0000'; // Red border for testing
            console.log('Profile photo modal opened with circular frame');
        }
    }

    closeProfilePhotoModal() {
        const modal = document.getElementById('profilePhotoModal');
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }

    // Media Picker functionality
    setupMediaPicker() {
        console.log('Setting up media picker...');
        
        // Create media picker modal HTML
        const mediaPickerHTML = `
            <div class="media-picker-overlay" id="mediaPickerModal" style="display: none;">
                <div class="media-picker-modal">
                    <div class="modal-header">
                        <h2 class="modal-title">Add media</h2>
                        <button class="close-btn" onclick="closeMediaPicker()">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="media-options" id="mediaOptions">
                        <button class="media-option" onclick="openCamera()">
                            <i class="fas fa-camera" style="color: #0a66c2;"></i>
                            <div class="media-option-text">
                                <div class="media-option-title">Take a photo</div>
                                <div class="media-option-subtitle">Use your camera</div>
                            </div>
                        </button>
                        <button class="media-option" onclick="openGallery()">
                            <i class="fas fa-images" style="color: #00a651;"></i>
                            <div class="media-option-text">
                                <div class="media-option-title">Choose from gallery</div>
                                <div class="media-option-subtitle">Select from your photos</div>
                            </div>
                        </button>
                        <button class="media-option" onclick="openFileBrowser()">
                            <i class="fas fa-folder-open" style="color: #ff6b35;"></i>
                            <div class="media-option-text">
                                <div class="media-option-title">Browse files</div>
                                <div class="media-option-subtitle">Select from device storage</div>
                            </div>
                        </button>
                    </div>
                    <div class="preview-section" id="previewSection">
                        <img id="previewImage" class="preview-image" alt="Preview">
                        <div class="preview-actions">
                            <button class="preview-btn secondary" onclick="retakePhoto()">
                                <i class="fas fa-redo"></i> Retake
                            </button>
                            <button class="preview-btn primary" onclick="savePhoto()">
                                <i class="fas fa-check"></i> Save
                            </button>
                        </div>
                    </div>
                    <div class="post-upload-section" id="postUploadSection">
                        <img id="postPreviewImage" class="preview-image" alt="Post Preview">
                        <textarea class="caption-input" placeholder="What's on your mind?" id="captionInput"></textarea>
                        <button class="post-btn" onclick="publishPost()">
                            <i class="fas fa-paper-plane"></i> Post
                        </button>
                    </div>
                    <input type="file" id="cameraInput" class="hidden-file-input" accept="image/*" capture="environment">
                    <input type="file" id="galleryInput" class="hidden-file-input" accept="image/*,video/*">
                    <input type="file" id="fileInput" class="hidden-file-input" accept="image/*,video/*">
                </div>
            </div>
        `;
        
        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', mediaPickerHTML);
        console.log('Media picker HTML added to body');
        
        // Setup file input event listeners
        this.setupMediaPickerEventListeners();
    }

    setupMediaPickerEventListeners() {
        let currentMode = 'profile';
        let selectedFile = null;

        // File input event listeners
        const cameraInput = document.getElementById('cameraInput');
        const galleryInput = document.getElementById('galleryInput');
        const fileInput = document.getElementById('fileInput');

        if (cameraInput) {
            cameraInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    this.showMediaPreview(e.target.files[0]);
                }
            });
        }

        if (galleryInput) {
            galleryInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    this.showMediaPreview(e.target.files[0]);
                }
            });
        }

        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    this.showMediaPreview(e.target.files[0]);
                }
            });
        }

        // Store mode and file globally
        window.mediaPickerMode = currentMode;
        window.selectedMediaFile = selectedFile;
    }

    showMediaPreview(file) {
        window.selectedMediaFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('previewImage').src = e.target.result;
            document.getElementById('postPreviewImage').src = e.target.result;
        };
        reader.readAsDataURL(file);

        document.getElementById('mediaOptions').style.display = 'none';
        document.getElementById('previewSection').classList.add('active');
    }

    showMediaPicker(mode = 'profile') {
        console.log('Opening media picker in mode:', mode);
        window.mediaPickerMode = mode;
        const modal = document.getElementById('mediaPickerModal');
        if (modal) {
            modal.style.display = 'flex';
            this.showMediaOptions();
            console.log('Media picker modal opened successfully');
        } else {
            console.error('Media picker modal not found');
        }
    }

    showMediaOptions() {
        document.getElementById('mediaOptions').style.display = 'block';
        document.getElementById('previewSection').classList.remove('active');
        document.getElementById('postUploadSection').classList.remove('active');
    }

    closeMediaPicker() {
        const modal = document.getElementById('mediaPickerModal');
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// Add notification animations to CSS
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        font-size: 18px;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(notificationStyles);

// Initialize the application
document.addEventListener('DOMContentLoaded', async () => {
    window.fashionThoughtsApp = new FashionThoughts();
    await window.fashionThoughtsApp.init();
});

// Global function for closing profile photo modal
function closeProfilePhotoModal() {
    const app = window.fashionThoughtsApp;
    if (app) {
        app.closeProfilePhotoModal();
    }
}

// Global functions for media picker
function openMediaPickerForProfile() {
    const app = window.fashionThoughtsApp;
    if (app) {
        app.showMediaPicker('profile');
    }
}

function openMediaPickerForPost() {
    const app = window.fashionThoughtsApp;
    if (app) {
        app.showMediaPicker('post');
    }
}

function closeMediaPicker() {
    const app = window.fashionThoughtsApp;
    if (app) {
        app.closeMediaPicker();
    }
}

function openCamera() {
    const cameraInput = document.getElementById('cameraInput');
    if (cameraInput) {
        cameraInput.click();
        console.log('Camera input clicked');
    } else {
        console.error('Camera input not found');
    }
}

function openGallery() {
    const galleryInput = document.getElementById('galleryInput');
    if (galleryInput) {
        galleryInput.click();
        console.log('Gallery input clicked');
    } else {
        console.error('Gallery input not found');
    }
}

function openFileBrowser() {
    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
        fileInput.click();
        console.log('File input clicked');
    } else {
        console.error('File input not found');
    }
}

function retakePhoto() {
    const app = window.fashionThoughtsApp;
    if (app) {
        app.showMediaOptions();
    }
}

function savePhoto() {
    if (window.mediaPickerMode === 'profile') {
        console.log('Profile photo saved:', window.selectedMediaFile);
        // Update the profile photo in the modal
        const profilePhotoImage = document.getElementById('profilePhotoImage');
        if (profilePhotoImage && window.selectedMediaFile) {
            const reader = new FileReader();
            reader.onload = function(e) {
                profilePhotoImage.src = e.target.result;
            };
            reader.readAsDataURL(window.selectedMediaFile);
        }
        closeMediaPicker();
    } else {
        showPostUpload();
    }
}

function showPostUpload() {
    document.getElementById('previewSection').classList.remove('active');
    document.getElementById('postUploadSection').classList.add('active');
}

function publishPost() {
    const caption = document.getElementById('captionInput').value;
    console.log('Post published:', { file: window.selectedMediaFile, caption });
    // Add your post publishing logic here
    closeMediaPicker();
} 
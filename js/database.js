// =====================================================
// PONLEU ICT DATABASE MODULE
// =====================================================

const DB_KEYS = {
    USERS: 'ponleu_users',
    POSTS: 'ponleu_posts',
    COMMENTS: 'ponleu_comments',
    IMAGES: 'ponleu_images',
    SESSION: 'ponleu_session'
};

// Initialize default data
function initDatabase() {
    // Initialize Users
    if (!localStorage.getItem(DB_KEYS.USERS)) {
        const defaultUsers = [
            { 
                id: 1, 
                name: 'Admin User',
                email: 'admin@ponleu.com', 
                password: 'admin123', 
                role: 'admin',
                avatar: null,
                bio: 'System Administrator',
                createdAt: new Date().toISOString(),
                status: 'active'
            },
            { 
                id: 2, 
                name: 'Demo User',
                email: 'user@ponleu.com', 
                password: 'user123', 
                role: 'user',
                avatar: null,
                bio: 'Regular user',
                createdAt: new Date().toISOString(),
                status: 'active'
            }
        ];
        localStorage.setItem(DB_KEYS.USERS, JSON.stringify(defaultUsers));
    }
    
    // Initialize Posts
    if (!localStorage.getItem(DB_KEYS.POSTS)) {
        const defaultPosts = [
            { 
                id: 1, 
                type: 'programs', 
                title: 'កម្មវិធីបណ្តុះបណ្តាល Digital Marketing', 
                excerpt: 'រៀនពីបច្ចេកទេសទីផ្សារតាមប្រព័ន្ធឌីជីថល អនុវត្តជាក់ស្តែងជាមួយគម្រោងពិត',
                content: 'កម្មវិធីនេះផ្តល់ជូននូវចំណេះដឹងពេញលេញពី SEO, Social Media Marketing, Google Ads, Facebook Ads, Email Marketing និង Content Creation។ អ្នកនឹងទទួលបានបទពិសោធន៍ជាក់ស្តែងតាមរយៈគម្រោងជាក់ស្តែង និងសិក្ខាសាលាផ្ទាល់។',
                image: '',
                date: '2024-01-15',
                status: 'published',
                views: 1250,
                authorId: 1
            },
            { 
                id: 2, 
                type: 'programs', 
                title: 'Web Development Bootcamp', 
                excerpt: 'ក្លាយជា Full Stack Developer ក្នុងរយៈពេល ៦ ខែ ជាមួយគម្រោងជាក់ស្តែង',
                content: 'សិក្សាពី HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, MongoDB, MySQL និងបង្កើតគម្រោងជាក់ស្តែងដូចជា E-commerce, Blog System, CMS។ បញ្ចប់វគ្គសិក្សាអ្នកនឹងក្លាយជា Full Stack Developer ដែលត្រៀមខ្លួនសម្រាប់ទីផ្សារការងារ។',
                image: '',
                date: '2024-02-01',
                status: 'published',
                views: 890,
                authorId: 1
            },
            { 
                id: 3, 
                type: 'sharing', 
                title: 'បទពិសោធន៍ក្នុងវិស័យ ICT នៅកម្ពុជា', 
                excerpt: 'ចែករំលែកពីផ្លូវអាជីព និងមេរៀនដែលទទួលបានពីអ្នកជំនាញក្នុងវិស័យបច្ចេកវិទ្យា',
                content: 'សូមស្វាគមន៍មកកាន់វេទិកាចែករំលែកចំណេះដឹង ICT របស់យើងខ្ញុំ។ នៅទីនេះអ្នកអាចចែករំលែកបទពិសោធន៍ សួរសំណួរ និងពិភាក្សាអំពីបច្ចេកវិទ្យាជាមួយសហគមន៍។',
                image: '',
                date: '2024-01-20',
                status: 'published',
                views: 2340,
                authorId: 1
            },
            { 
                id: 4, 
                type: 'sharing', 
                title: 'របៀបរៀនកូដដោយខ្លួនឯងប្រកបដោយប្រសិទ្ធភាព', 
                excerpt: 'គន្លឹះ និងធនធានសម្រាប់អ្នកចាប់ផ្តើមរៀនសរសេរកូដដោយខ្លួនឯង',
                content: 'ការរៀនសរសេរកូដដោយខ្លួនឯងអាចជាបញ្ហាប្រឈម ប៉ុន្តែប្រសិនបើអ្នកមានវិធីសាស្ត្រត្រឹមត្រូវ អ្នកអាចជោគជ័យបាន។ អត្ថបទនេះនឹងចែករំលែកគន្លឹះ វគ្គសិក្សាឥតគិតថ្លៃ និងធនធានដែលមានប្រយោជន៍។',
                image: '',
                date: '2024-02-10',
                status: 'published',
                views: 1560,
                authorId: 2
            }
        ];
        localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(defaultPosts));
    }
    
    // Initialize Comments
    if (!localStorage.getItem(DB_KEYS.COMMENTS)) {
        const defaultComments = [
            { 
                id: 1, 
                postId: 3, 
                userId: 2,
                userName: 'Demo User',
                content: 'អរគុណសម្រាប់ការចែករំលែកដ៏មានប្រយោជន៍! ខ្ញុំទទួលបានចំណេះដឹងថ្មីៗជាច្រើន។',
                date: '2024-01-21T08:00:00Z',
                status: 'approved'
            },
            { 
                id: 2, 
                postId: 4, 
                userId: null,
                userName: 'Sokha',
                content: 'អត្ថបទល្អណាស់! សូមជួយចែករំលែកបន្ថែមទៀតអំពីប្រធានបទនេះ។',
                date: '2024-02-11T10:30:00Z',
                status: 'pending'
            }
        ];
        localStorage.setItem(DB_KEYS.COMMENTS, JSON.stringify(defaultComments));
    }
    
    // Initialize Images
    if (!localStorage.getItem(DB_KEYS.IMAGES)) {
        localStorage.setItem(DB_KEYS.IMAGES, JSON.stringify([]));
    }
}

// =====================================================
// USER CRUD OPERATIONS
// =====================================================

const DB = {
    // Get all users
    getUsers: () => JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '[]'),
    
    // Get user by ID
    getUserById: (id) => DB.getUsers().find(u => u.id === id),
    
    // Get user by email
    getUserByEmail: (email) => DB.getUsers().find(u => u.email === email),
    
    // Create new user
    createUser: (userData) => {
        const users = DB.getUsers();
        const newUser = {
            id: Date.now(),
            ...userData,
            role: 'user',
            avatar: null,
            bio: '',
            createdAt: new Date().toISOString(),
            status: 'active'
        };
        users.push(newUser);
        localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
        return newUser;
    },
    
    // Update user
    updateUser: (id, data) => {
        const users = DB.getUsers();
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            users[index] = { ...users[index], ...data };
            localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
            return users[index];
        }
        return null;
    },
    
    // Delete user
    deleteUser: (id) => {
        const users = DB.getUsers();
        const filtered = users.filter(u => u.id !== id);
        localStorage.setItem(DB_KEYS.USERS, JSON.stringify(filtered));
    },
    
    // =====================================================
    // POST CRUD OPERATIONS
    // =====================================================
    
    getPosts: () => JSON.parse(localStorage.getItem(DB_KEYS.POSTS) || '[]'),
    
    getPostById: (id) => DB.getPosts().find(p => p.id === id),
    
    getPublishedPosts: () => DB.getPosts().filter(p => p.status === 'published'),
    
    getPostsByType: (type) => DB.getPublishedPosts().filter(p => p.type === type),
    
    getPostsByAuthor: (authorId) => DB.getPosts().filter(p => p.authorId === authorId),
    
    createPost: (postData) => {
        const posts = DB.getPosts();
        const newPost = {
            id: Date.now(),
            ...postData,
            views: 0,
            date: new Date().toISOString().split('T')[0],
            status: postData.status || 'published'
        };
        posts.push(newPost);
        localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(posts));
        return newPost;
    },
    
    updatePost: (id, data) => {
        const posts = DB.getPosts();
        const index = posts.findIndex(p => p.id === id);
        if (index !== -1) {
            posts[index] = { ...posts[index], ...data };
            localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(posts));
            return posts[index];
        }
        return null;
    },
    
    deletePost: (id) => {
        const posts = DB.getPosts();
        const filtered = posts.filter(p => p.id !== id);
        localStorage.setItem(DB_KEYS.POSTS, JSON.stringify(filtered));
    },
    
    incrementPostViews: (id) => {
        const post = DB.getPostById(id);
        if (post) {
            DB.updatePost(id, { views: (post.views || 0) + 1 });
        }
    },
    
    // =====================================================
    // COMMENT CRUD OPERATIONS
    // =====================================================
    
    getComments: () => JSON.parse(localStorage.getItem(DB_KEYS.COMMENTS) || '[]'),
    
    getCommentsByPost: (postId) => DB.getComments().filter(c => c.postId === postId && c.status === 'approved'),
    
    getPendingComments: () => DB.getComments().filter(c => c.status === 'pending'),
    
    getAllCommentsWithDetails: () => {
        const comments = DB.getComments();
        const posts = DB.getPosts();
        return comments.map(comment => ({
            ...comment,
            postTitle: posts.find(p => p.id === comment.postId)?.title || 'Unknown'
        }));
    },
    
    createComment: (commentData) => {
        const comments = DB.getComments();
        const newComment = {
            id: Date.now(),
            ...commentData,
            date: new Date().toISOString(),
            status: commentData.userId ? 'approved' : 'pending'
        };
        comments.push(newComment);
        localStorage.setItem(DB_KEYS.COMMENTS, JSON.stringify(comments));
        return newComment;
    },
    
    updateCommentStatus: (id, status) => {
        const comments = DB.getComments();
        const index = comments.findIndex(c => c.id === id);
        if (index !== -1) {
            comments[index].status = status;
            localStorage.setItem(DB_KEYS.COMMENTS, JSON.stringify(comments));
        }
    },
    
    deleteComment: (id) => {
        const comments = DB.getComments();
        const filtered = comments.filter(c => c.id !== id);
        localStorage.setItem(DB_KEYS.COMMENTS, JSON.stringify(filtered));
    },
    
    // =====================================================
    // IMAGE CRUD OPERATIONS
    // =====================================================
    
    getImages: () => JSON.parse(localStorage.getItem(DB_KEYS.IMAGES) || '[]'),
    
    saveImage: (imageData) => {
        const images = DB.getImages();
        const newImage = {
            id: Date.now(),
            ...imageData,
            date: new Date().toISOString()
        };
        images.push(newImage);
        localStorage.setItem(DB_KEYS.IMAGES, JSON.stringify(images));
        return newImage;
    },
    
    deleteImage: (id) => {
        const images = DB.getImages();
        const filtered = images.filter(i => i.id !== id);
        localStorage.setItem(DB_KEYS.IMAGES, JSON.stringify(filtered));
    },
    
    // =====================================================
    // SESSION MANAGEMENT
    // =====================================================
    
    setSession: (user) => {
        const sessionData = {
            user: { id: user.id, name: user.name, email: user.email, role: user.role },
            expires: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
        };
        localStorage.setItem(DB_KEYS.SESSION, JSON.stringify(sessionData));
    },
    
    getSession: () => JSON.parse(localStorage.getItem(DB_KEYS.SESSION) || 'null'),
    
    clearSession: () => localStorage.removeItem(DB_KEYS.SESSION),
    
    isLoggedIn: () => {
        const session = DB.getSession();
        if (!session) return false;
        if (Date.now() > session.expires) {
            DB.clearSession();
            return false;
        }
        return true;
    },
    
    getCurrentUser: () => {
        const session = DB.getSession();
        if (session && DB.isLoggedIn()) {
            const fullUser = DB.getUserById(session.user.id);
            return fullUser || session.user;
        }
        return null;
    },
    
    isAdmin: () => {
        const user = DB.getCurrentUser();
        return user && user.role === 'admin';
    },
    
    // =====================================================
    // STATISTICS
    // =====================================================
    
    getStats: () => {
        const posts = DB.getPosts();
        const comments = DB.getComments();
        const users = DB.getUsers();
        const images = DB.getImages();
        
        return {
            totalPosts: posts.length,
            publishedPosts: posts.filter(p => p.status === 'published').length,
            totalComments: comments.length,
            pendingComments: comments.filter(c => c.status === 'pending').length,
            totalUsers: users.length,
            totalImages: images.length,
            totalViews: posts.reduce((sum, p) => sum + (p.views || 0), 0)
        };
    }
};

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('km-KH', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('km-KH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize database on load
initDatabase();
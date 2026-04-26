// Posts management for admin

let currentEditId = null;

function renderPosts() {
    const posts = getAllItems(DB_KEYS.POSTS);
    const container = document.getElementById('posts-list');
    
    if (!container) return;
    
    if (posts.length === 0) {
        container.innerHTML = '<p>មិនទាន់មានអត្ថបទទេ។ សូមបង្កើតអត្ថបទថ្មី!</p>';
        return;
    }
    
    let html = '';
    posts.forEach(post => {
        html += `
            <div class="card" data-post-id="${post.id}">
                ${post.image ? `<img src="${post.image}" class="card-image" style="height:150px">` : ''}
                <h3>${escapeHtml(post.title)}</h3>
                <p class="text-muted">ប្រភេទ: ${post.category} | ${formatDate(post.createdAt)}</p>
                <p>${escapeHtml(post.content.substring(0, 150))}...</p>
                <div class="mt-3">
                    <button onclick="editPost(${post.id})" class="btn btn-secondary">កែប្រែ</button>
                    <button onclick="deletePostConfirm(${post.id})" class="btn btn-danger">លុប</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function showCreateForm() {
    currentEditId = null;
    document.getElementById('form-title').textContent = 'បង្កើតអត្ថបទថ្មី';
    document.getElementById('post-title').value = '';
    document.getElementById('post-category').value = 'programs';
    document.getElementById('post-content').value = '';
    document.getElementById('post-image').value = '';
    document.getElementById('post-form').style.display = 'block';
    document.getElementById('posts-list').style.display = 'none';
    document.getElementById('show-form-btn').style.display = 'none';
}

function editPost(id) {
    const posts = getAllItems(DB_KEYS.POSTS);
    const post = posts.find(p => p.id === id);
    
    if (post) {
        currentEditId = id;
        document.getElementById('form-title').textContent = 'កែប្រែអត្ថបទ';
        document.getElementById('post-title').value = post.title;
        document.getElementById('post-category').value = post.category;
        document.getElementById('post-content').value = post.content;
        document.getElementById('post-image').value = post.image || '';
        document.getElementById('post-form').style.display = 'block';
        document.getElementById('posts-list').style.display = 'none';
        document.getElementById('show-form-btn').style.display = 'none';
    }
}

function savePost() {
    const title = document.getElementById('post-title').value.trim();
    const category = document.getElementById('post-category').value;
    const content = document.getElementById('post-content').value.trim();
    const image = document.getElementById('post-image').value;
    
    if (!title || !content) {
        alert('សូមបំពេញចំណងជើង និងខ្លឹមសារអត្ថបទ');
        return;
    }
    
    const currentUser = getCurrentUser();
    
    if (currentEditId) {
        // Update existing post
        updateItem(DB_KEYS.POSTS, currentEditId, {
            title,
            category,
            content,
            image,
            updatedAt: new Date().toISOString()
        });
        alert('បានកែប្រែអត្ថបទដោយជោគជ័យ');
    } else {
        // Create new post
        addItem(DB_KEYS.POSTS, {
            title,
            category,
            content,
            image,
            author: currentUser.name,
            status: 'published',
            createdAt: new Date().toISOString()
        });
        alert('បានបង្កើតអត្ថបទថ្មីដោយជោគជ័យ');
    }
    
    cancelForm();
    renderPosts();
}

function cancelForm() {
    document.getElementById('post-form').style.display = 'none';
    document.getElementById('posts-list').style.display = 'block';
    document.getElementById('show-form-btn').style.display = 'block';
    currentEditId = null;
}

function deletePostConfirm(id) {
    if (confirm('តើអ្នកប្រាកដជាចង់លុបអត្ថបទនេះ?')) {
        deleteItem(DB_KEYS.POSTS, id);
        renderPosts();
        alert('បានលុបអត្ថបទដោយជោគជ័យ');
    }
}

function loadPublicPosts(category, containerId) {
    const posts = getPostsByCategory(category);
    const container = document.getElementById(containerId);
    
    if (!container) return;
    
    if (posts.length === 0) {
        container.innerHTML = '<p>មិនទាន់មានអត្ថបទក្នុងប្រភេទនេះទេ។ សូមមកទស្សនាពេលក្រោយ!</p>';
        return;
    }
    
    let html = '';
    posts.forEach(post => {
        html += `
            <div class="card">
                ${post.image ? `<img src="${post.image}" class="card-image" alt="${post.title}">` : ''}
                <h3>${escapeHtml(post.title)}</h3>
                <p class="text-muted">${formatDate(post.createdAt)} | ដោយ: ${post.author}</p>
                <p>${escapeHtml(post.content)}</p>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function loadSharingPostsWithComments() {
    const posts = getPostsByCategory('sharing');
    const container = document.getElementById('sharing-posts');
    
    if (!container) return;
    
    if (posts.length === 0) {
        container.innerHTML = '<p>មិនទាន់មានអត្ថបទចែករំលែកទេ។</p>';
        return;
    }
    
    let html = '';
    posts.forEach(post => {
        html += `
            <div class="card" data-post-id="${post.id}">
                ${post.image ? `<img src="${post.image}" class="card-image" alt="${post.title}">` : ''}
                <h3>${escapeHtml(post.title)}</h3>
                <p class="text-muted">${formatDate(post.createdAt)} | ដោយ: ${post.author}</p>
                <p>${escapeHtml(post.content)}</p>
                
                <!-- Comments section for this post -->
                <div class="comments-section">
                    <h4>មតិយោបល់ (${getCommentsByPost(post.id).length})</h4>
                    <div id="comments-${post.id}"></div>
                    
                    <div class="comment-form mt-3">
                        <h5>បន្ថែមមតិយោបល់របស់អ្នក</h5>
                        <input type="text" id="comment-name-${post.id}" placeholder="ឈ្មោះរបស់អ្នក" class="form-control mb-2">
                        <textarea id="comment-content-${post.id}" placeholder="សរសេរមតិយោបល់របស់អ្នកនៅទីនេះ..." rows="3" class="form-control mb-2"></textarea>
                        <button onclick="submitCommentAndReload(${post.id})" class="btn btn-primary">បញ្ជូនមតិ</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML = html;
        
        // Load existing comments for this post
        loadComments(post.id, `comments-${post.id}`);
    });
}

function submitCommentAndReload(postId) {
    const userName = document.getElementById(`comment-name-${postId}`).value.trim();
    const content = document.getElementById(`comment-content-${postId}`).value.trim();
    
    if (submitComment(postId, userName, content)) {
        document.getElementById(`comment-name-${postId}`).value = '';
        document.getElementById(`comment-content-${postId}`).value = '';
        loadComments(postId, `comments-${postId}`);
    }
}
// Dashboard statistics and charts

function loadDashboard() {
    const stats = getStats();
    
    // Update stats numbers
    document.getElementById('total-posts').textContent = stats.totalPosts;
    document.getElementById('total-comments').textContent = stats.totalComments;
    document.getElementById('total-users').textContent = stats.totalUsers;
    document.getElementById('published-posts').textContent = stats.publishedPosts;
    
    // Load recent posts
    loadRecentPosts();
    
    // Load recent comments
    loadRecentComments();
}

function loadRecentPosts() {
    const posts = getAllItems(DB_KEYS.POSTS);
    const recentPosts = posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
    const container = document.getElementById('recent-posts');
    
    if (!container) return;
    
    if (recentPosts.length === 0) {
        container.innerHTML = '<p>មិនទាន់មានអត្ថបទទេ</p>';
        return;
    }
    
    let html = '';
    recentPosts.forEach(post => {
        html += `
            <div class="card">
                <h4>${escapeHtml(post.title)}</h4>
                <p class="text-muted small">ប្រភេទ: ${post.category} | ${formatDate(post.createdAt)}</p>
                <p>${escapeHtml(post.content.substring(0, 100))}...</p>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function loadRecentComments() {
    const comments = getAllItems(DB_KEYS.COMMENTS);
    const recentComments = comments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
    const container = document.getElementById('recent-comments');
    
    if (!container) return;
    
    if (recentComments.length === 0) {
        container.innerHTML = '<p>មិនទាន់មានមតិយោបល់ទេ</p>';
        return;
    }
    
    let html = '';
    recentComments.forEach(comment => {
        html += `
            <div class="card">
                <div class="flex justify-between">
                    <strong>${escapeHtml(comment.userName)}</strong>
                    <span class="text-muted">${formatDate(comment.createdAt)}</span>
                </div>
                <p class="mt-1">${escapeHtml(comment.content.substring(0, 80))}...</p>
                <span class="status-badge ${comment.status === 'approved' ? 'status-approved' : 'status-pending'}">
                    ${comment.status === 'approved' ? 'បានអនុម័ត' : 'កំពុងរង់ចាំ'}
                </span>
            </div>
        `;
    });
    
    container.innerHTML = html;
}
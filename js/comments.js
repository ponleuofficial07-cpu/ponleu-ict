// Comments system for Sharing page

function submitComment(postId, userName, content) {
    if (!userName || !content) {
        alert('សូមបំពេញឈ្មោះ និង មតិយោបល់');
        return false;
    }
    
    const newComment = {
        postId: postId,
        userName: userName,
        content: content,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    addItem(DB_KEYS.COMMENTS, newComment);
    alert('មតិយោបល់របស់អ្នកត្រូវបានផ្ញើរួចរាល់! រង់ចាំការអនុម័តពីអ្នកគ្រប់គ្រង');
    return true;
}

function loadComments(postId, containerId) {
    const comments = getCommentsByPost(postId);
    const container = document.getElementById(containerId);
    
    if (!container) return;
    
    if (comments.length === 0) {
        container.innerHTML = '<p class="text-muted">មិនទាន់មានមតិយោបល់នៅឡើយទេ។ សូមចូលរួមចែករំលែកមតិ!</p>';
        return;
    }
    
    let html = '';
    comments.forEach(comment => {
        html += `
            <div class="comment">
                <div class="comment-author">${escapeHtml(comment.userName)}</div>
                <div class="comment-date">${formatDate(comment.createdAt)}</div>
                <div class="comment-content">${escapeHtml(comment.content)}</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function renderAdminComments() {
    const comments = getAllComments();
    const container = document.getElementById('comments-list');
    
    if (!container) return;
    
    if (comments.length === 0) {
        container.innerHTML = '<p>មិនទាន់មានមតិយោបល់ទេ</p>';
        return;
    }
    
    let html = '';
    comments.forEach(comment => {
        // Get post title
        const posts = getAllItems(DB_KEYS.POSTS);
        const post = posts.find(p => p.id === comment.postId);
        
        html += `
            <div class="card" data-comment-id="${comment.id}">
                <div class="flex justify-between items-start">
                    <div>
                        <strong>${escapeHtml(comment.userName)}</strong>
                        <span class="comment-date">${formatDate(comment.createdAt)}</span>
                    </div>
                    <span class="status-badge ${comment.status === 'approved' ? 'status-approved' : 'status-pending'}">
                        ${comment.status === 'approved' ? 'បានអនុម័ត' : 'កំពុងរង់ចាំ'}
                    </span>
                </div>
                <p class="mt-2"><strong>លើអត្ថបទ:</strong> ${post ? post.title : 'N/A'}</p>
                <p class="mt-1">${escapeHtml(comment.content)}</p>
                <div class="mt-3">
                    ${comment.status === 'pending' ? `<button onclick="approveComment(${comment.id})" class="btn btn-primary btn-sm">អនុម័ត</button>` : ''}
                    <button onclick="deleteComment(${comment.id})" class="btn btn-danger btn-sm">លុប</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function approveComment(commentId) {
    updateItem(DB_KEYS.COMMENTS, commentId, { status: 'approved' });
    renderAdminComments();
    alert('បានអនុម័តមតិយោបល់ដោយជោគជ័យ');
}

function deleteComment(commentId) {
    if (confirm('តើអ្នកប្រាកដជាចង់លុបមតិយោបល់នេះ?')) {
        deleteItem(DB_KEYS.COMMENTS, commentId);
        renderAdminComments();
        alert('បានលុបមតិយោបល់ដោយជោគជ័យ');
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('km-KH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}
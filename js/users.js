// User management for admin

function renderUsers() {
    const users = getAllItems(DB_KEYS.USERS);
    const container = document.getElementById('users-list');
    const currentUser = getCurrentUser();
    
    if (!container) return;
    
    if (users.length === 0) {
        container.innerHTML = '<p>មិនទាន់មានអ្នកប្រើប្រាស់ទេ</p>';
        return;
    }
    
    let html = '';
    users.forEach(user => {
        html += `
            <div class="card" data-user-id="${user.id}">
                <div class="flex justify-between items-start">
                    <div>
                        <strong>${escapeHtml(user.name)}</strong><br>
                        <span class="text-muted">${escapeHtml(user.email)}</span>
                        <span class="role-badge ${user.role === 'admin' ? 'role-admin' : 'role-editor'}">
                            ${user.role === 'admin' ? 'អ្នកគ្រប់គ្រង' : 'អ្នកកែសម្រួល'}
                        </span>
                    </div>
                    ${currentUser && currentUser.id !== user.id && currentUser.role === 'admin' ? `
                        <div>
                            <button onclick="deleteUser(${user.id})" class="btn btn-danger btn-sm">លុប</button>
                        </div>
                    ` : ''}
                </div>
                <div class="text-muted small mt-2">បានចុះឈ្មោះ: ${formatDate(user.createdAt)}</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function showAddUserForm() {
    document.getElementById('add-user-form').style.display = 'block';
}

function hideAddUserForm() {
    document.getElementById('add-user-form').style.display = 'none';
    document.getElementById('new-user-name').value = '';
    document.getElementById('new-user-email').value = '';
    document.getElementById('new-user-password').value = '';
    document.getElementById('new-user-role').value = 'editor';
}

function addNewUser() {
    const name = document.getElementById('new-user-name').value.trim();
    const email = document.getElementById('new-user-email').value.trim();
    const password = document.getElementById('new-user-password').value;
    const role = document.getElementById('new-user-role').value;
    
    if (!name || !email || !password) {
        alert('សូមបំពេញព័ត៌មានទាំងអស់');
        return;
    }
    
    if (password.length < 4) {
        alert('ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច 4 តួអក្សរ');
        return;
    }
    
    const result = addUser({ name, email, password, role });
    
    if (result.success) {
        alert('បានបន្ថែមអ្នកប្រើប្រាស់ថ្មីដោយជោគជ័យ');
        hideAddUserForm();
        renderUsers();
    } else {
        alert(result.message);
    }
}

function deleteUser(userId) {
    if (confirm('តើអ្នកប្រាកដជាចង់លុបអ្នកប្រើប្រាស់នេះ?')) {
        const result = deleteUser(userId);
        if (result.success) {
            renderUsers();
            alert('បានលុបអ្នកប្រើប្រាស់ដោយជោគជ័យ');
        } else {
            alert(result.message);
        }
    }
}
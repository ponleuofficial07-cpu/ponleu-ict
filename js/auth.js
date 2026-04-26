// =====================================================
// PONLEU ICT AUTHENTICATION MODULE
// =====================================================

function register(name, email, password, confirmPassword) {
    // Validation
    if (!name || !email || !password) {
        showToast('សូមបំពេញព័ត៌មានទាំងអស់', 'error');
        return false;
    }
    
    if (password !== confirmPassword) {
        showToast('ពាក្យសម្ងាត់មិនត្រូវគ្នា', 'error');
        return false;
    }
    
    if (password.length < 6) {
        showToast('ពាក្យសម្ងាត់ត្រូវមានយ៉ាងហោចណាស់ ៦ តួអក្សរ', 'error');
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('សូមបញ្ចូលអ៊ីមែលឱ្យបានត្រឹមត្រូវ', 'error');
        return false;
    }
    
    // Check if email already exists
    const existingUser = DB.getUserByEmail(email);
    if (existingUser) {
        showToast('អ៊ីមែលនេះត្រូវបានប្រើប្រាស់រួចហើយ', 'error');
        return false;
    }
    
    // Create user
    const newUser = DB.createUser({
        name: name,
        email: email,
        password: password
    });
    
    showToast('បង្កើតគណនីដោយជោគជ័យ! សូមចូលប្រព័ន្ធ');
    return true;
}

function login(email, password) {
    if (!email || !password) {
        showToast('សូមបំពេញអ៊ីមែល និងពាក្យសម្ងាត់', 'error');
        return false;
    }
    
    const user = DB.getUserByEmail(email);
    
    if (!user || user.password !== password) {
        showToast('អ៊ីមែល ឬ ពាក្យសម្ងាត់មិនត្រឹមត្រូវ', 'error');
        return false;
    }
    
    if (user.status !== 'active') {
        showToast('គណនីរបស់អ្នកត្រូវបានបិទ', 'error');
        return false;
    }
    
    DB.setSession(user);
    showToast(`ស្វាគមន៍មកកាន់ Ponleu ICT, ${user.name}!`);
    return true;
}

function logout() {
    DB.clearSession();
    showToast('ចាកចេញពីប្រព័ន្ធដោយជោគជ័យ');
    window.location.href = 'index.html';
}

function requireAuth() {
    if (!DB.isLoggedIn()) {
        showToast('សូមចូលប្រព័ន្ធដើម្បីប្រើប្រាស់សេវាកម្មនេះ', 'warning');
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

function requireAdmin() {
    if (!requireAuth()) return false;
    if (!DB.isAdmin()) {
        showToast('អ្នកមិនមានសិទ្ធិចូលប្រើទំព័រនេះទេ', 'error');
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

function updateNavigation() {
    const authLink = document.getElementById('authLink');
    const userMenu = document.getElementById('userMenu');
    const adminLink = document.getElementById('adminLink');
    
    if (!authLink) return;
    
    if (DB.isLoggedIn()) {
        const user = DB.getCurrentUser();
        
        if (userMenu) {
            userMenu.style.display = 'block';
            const userNameSpan = document.getElementById('userName');
            if (userNameSpan) userNameSpan.textContent = user.name;
        }
        
        if (authLink) {
            authLink.style.display = 'none';
        }
        
        if (adminLink && DB.isAdmin()) {
            adminLink.style.display = 'block';
        }
    } else {
        if (userMenu) userMenu.style.display = 'none';
        if (authLink) authLink.style.display = 'block';
        if (adminLink) adminLink.style.display = 'none';
    }
}
// Image/Files management

let currentUploadingImage = null;

function renderImages() {
    const images = getAllItems(DB_KEYS.IMAGES);
    const container = document.getElementById('images-list');
    
    if (!container) return;
    
    if (images.length === 0) {
        container.innerHTML = '<p>មិនទាន់មានរូបភាពទេ។ សូមបង្ហោះរូបភាពថ្មី!</p>';
        return;
    }
    
    let html = '';
    images.forEach(image => {
        html += `
            <div class="card" data-image-id="${image.id}">
                <img src="${image.data}" style="width:100%; height:200px; object-fit:cover; border-radius:10px;">
                <p class="mt-2"><strong>${escapeHtml(image.name)}</strong></p>
                <p class="text-muted small">${formatDate(image.createdAt)}</p>
                <div class="mt-2">
                    <input type="text" value="${image.data}" id="image-url-${image.id}" style="width:100%; font-size:12px;" readonly>
                    <button onclick="copyImageUrl(${image.id})" class="btn btn-primary btn-sm mt-1">ចម្លង URL</button>
                    <button onclick="deleteImage(${image.id})" class="btn btn-danger btn-sm mt-1">លុប</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function uploadImage() {
    const fileInput = document.getElementById('image-file');
    const file = fileInput.files[0];
    
    if (!file) {
        alert('សូមជ្រើសរើសរូបភាព');
        return;
    }
    
    if (!file.type.startsWith('image/')) {
        alert('សូមជ្រើសរើសតែឯកសាររូបភាពប៉ុណ្ណោះ');
        return;
    }
    
    if (file.size > 2 * 1024 * 1024) {
        alert('ទំហំរូបភាពមិនអាចលើសពី 2MB');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const imageData = e.target.result;
        
        addItem(DB_KEYS.IMAGES, {
            name: file.name,
            size: file.size,
            type: file.type,
            data: imageData,
            createdAt: new Date().toISOString()
        });
        
        fileInput.value = '';
        renderImages();
        alert('បានបង្ហោះរូបភាពដោយជោគជ័យ');
    };
    
    reader.readAsDataURL(file);
}

function copyImageUrl(imageId) {
    const input = document.getElementById(`image-url-${imageId}`);
    if (input) {
        input.select();
        document.execCommand('copy');
        alert('បានចម្លង URL រូបភាពទៅក្នុង Clipboard');
    }
}

function deleteImage(imageId) {
    if (confirm('តើអ្នកប្រាកដជាចង់លុបរូបភាពនេះ?')) {
        deleteItem(DB_KEYS.IMAGES, imageId);
        renderImages();
        alert('បានលុបរូបភាពដោយជោគជ័យ');
    }
}

function getImageUrlForForm(imageId) {
    const images = getAllItems(DB_KEYS.IMAGES);
    const image = images.find(img => img.id === imageId);
    if (image) {
        document.getElementById('post-image').value = image.data;
        document.getElementById('image-preview').innerHTML = `<img src="${image.data}" style="max-width:200px; border-radius:8px;">`;
    }
}
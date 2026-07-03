const fs = require('fs');
const path = require('path');

const jsPath = path.join(__dirname, 'admin.js');
let js = fs.readFileSync(jsPath, 'utf8');

const bannersJS = `
// ==========================
// BANNER MANAGEMENT
// ==========================
function fetchBanners() {
    fetch('/api/banner')
        .then(res => res.json())
        .then(banners => {
            const tbody = document.getElementById('bannersTableBody');
            if (!tbody) return;
            tbody.innerHTML = '';
            
            banners.forEach(banner => {
                const tr = document.createElement('tr');
                tr.innerHTML = \`
                    <td><img src="\${banner.imagePath}" width="100" style="border-radius:4px;"></td>
                    <td>\${banner.title}</td>
                    <td><span style="background: #c9a063; padding: 2px 8px; border-radius: 4px; color: black; font-size: 0.8rem;">\${banner.tag}</span></td>
                    <td><button class="btn btn-danger" onclick="deleteBanner(\${banner.id})">Delete</button></td>
                \`;
                tbody.appendChild(tr);
            });
        })
        .catch(err => console.error("Error fetching banners:", err));
}

const bannerForm = document.getElementById('bannerForm');
if (bannerForm) {
    bannerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('tag', document.getElementById('bannerTag').value);
        formData.append('title', document.getElementById('bannerTitle').value);
        formData.append('description', document.getElementById('bannerDescription').value);
        formData.append('image', document.getElementById('bannerImage').files[0]);
        
        fetch('/api/banner/upload', {
            method: 'POST',
            body: formData
        })
        .then(res => {
            if(res.ok) {
                alert('Banner uploaded successfully!');
                bannerForm.reset();
                fetchBanners();
            } else {
                alert('Failed to upload banner');
            }
        });
    });
}

function deleteBanner(id) {
    if(confirm('Are you sure you want to delete this banner?')) {
        fetch('/api/banner/' + id, { method: 'DELETE' })
            .then(res => {
                if(res.ok) {
                    fetchBanners();
                } else {
                    alert('Failed to delete banner');
                }
            });
    }
}

// Add fetchBanners() to initialization
`;

if (!js.includes('BANNER MANAGEMENT')) {
    js += '\n' + bannersJS;
    
    // Call fetchBanners() when the script loads
    js = js.replace('fetchGallery();', 'fetchGallery();\n    fetchBanners();');
    
    fs.writeFileSync(jsPath, js);
    console.log("admin.js updated with Banner logic.");
}

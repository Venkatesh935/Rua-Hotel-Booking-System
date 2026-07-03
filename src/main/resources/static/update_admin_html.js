const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'admin.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// 1. Add "Banners" tab to sidebar
if (!html.includes('data-target="banners-section"')) {
    html = html.replace(
        '<li data-target="gallery-section">Gallery</li>',
        '<li data-target="gallery-section">Gallery</li>\n          <li data-target="banners-section">Banners</li>'
    );
}

// 2. Add Banners section
const bannersSection = `
      <!-- Banners Section -->
      <section id="banners-section" class="admin-section">
        <h2>Manage Banners</h2>
        
        <div class="form-card">
          <h3>Add New Banner</h3>
          <form id="bannerForm" enctype="multipart/form-data">
            <div class="form-group">
              <label>Tag (e.g., Premium Dining)</label>
              <input type="text" id="bannerTag" required />
            </div>
            <div class="form-group">
              <label>Title</label>
              <input type="text" id="bannerTitle" required />
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea id="bannerDescription" rows="3" required></textarea>
            </div>
            <div class="form-group">
              <label>Banner Image</label>
              <input type="file" id="bannerImage" accept="image/*" required />
            </div>
            <button type="submit" class="btn btn-primary">Upload Banner</button>
          </form>
        </div>

        <div class="table-card" style="margin-top: 30px;">
          <h3>Existing Banners</h3>
          <table class="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Tag</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="bannersTableBody">
              <!-- Banners will be loaded here -->
            </tbody>
          </table>
        </div>
      </section>
`;

if (!html.includes('id="banners-section"')) {
    html = html.replace('</main>', bannersSection + '\n    </main>');
    fs.writeFileSync(htmlPath, html);
    console.log("admin.html updated with Banners section.");
}

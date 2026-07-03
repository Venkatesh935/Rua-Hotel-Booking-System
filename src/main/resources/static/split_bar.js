const fs = require('fs');
const path = require('path');

// ======================================
// 1. UPDATE ADMIN.HTML
// ======================================
const htmlPath = path.join(__dirname, 'admin.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// Add Bar link to sidebar
if (!html.includes('href="#bar-management"')) {
    html = html.replace(
        '<a href="#menu-management">Menu</a>',
        '<a href="#menu-management">Menu</a>\n      <a href="#bar-management">Bar</a>'
    );
}

// Remove style="display:none;" from reviews
html = html.replace('<section class="admin-card" id="reviews" style="display:none;">', '<section class="admin-card" id="reviews">');

// Remove bar categories from menu-management
html = html.replace(/<option value="cocktails">Cocktails<\/option>\s*<option value="wines">Wines<\/option>\s*<option value="spirits">Spirits<\/option>/g, '');

// Create bar-management section
const barSectionHTML = `
    <section class="admin-card" id="bar-management">
      <div class="card-header">
        <h2>Bar Management</h2>
      </div>

      <form class="admin-form" id="barForm" enctype="multipart/form-data">
        <div class="form-row">
          <div class="form-group">
            <label for="barName">Drink Name</label>
            <input type="text" id="barName" placeholder="Enter drink name" />
          </div>
          <div class="form-group">
            <label for="barCategory">Category</label>
            <select id="barCategory">
              <option value="">Select category</option>
              <option value="cocktails">Cocktails</option>
              <option value="wines">Wines</option>
              <option value="spirits">Spirits</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="barPrice">Price</label>
            <input type="number" id="barPrice" placeholder="Enter price" />
          </div>

          <div class="form-group">
            <label for="barBadge">Badge</label>
            <input type="text" id="barBadge" placeholder="Special / Premium" />
          </div>
        </div>

        <div class="form-group">
          <label for="barDescription">Description</label>
          <textarea id="barDescription" rows="4" placeholder="Enter description"></textarea>
        </div>

        <div class="form-group">
          <label for="barImage">Upload Drink Image</label>
          <input type="file" id="barImage" accept="image/*" />
        </div>

        <button type="submit" class="admin-btn" id="barSubmitBtn">Add Bar Item</button>
        <p id="barMessage" class="form-message"></p>
      </form>

      <div class="manage-list-section">
        <h3>Manage Bar Items</h3>

        <div class="manage-toolbar">
          <input type="text" id="barSearchInput" class="manage-search" placeholder="Search drink...">

          <select id="barFilterCategory" class="manage-filter">
            <option value="all">All Categories</option>
            <option value="cocktails">Cocktails</option>
            <option value="wines">Wines</option>
            <option value="spirits">Spirits</option>
          </select>
        </div>

        <div id="barAdminList" class="manage-grid"></div>
      </div>
    </section>
`;

if (!html.includes('id="bar-management"')) {
    html = html.replace('</section>\n\n    <section class="admin-card" id="gallery-management">', '</section>\n' + barSectionHTML + '\n    <section class="admin-card" id="gallery-management">');
}

fs.writeFileSync(htmlPath, html);
console.log('admin.html updated successfully.');


// ======================================
// 2. UPDATE ADMIN.JS
// ======================================
const jsPath = path.join(__dirname, 'admin.js');
let js = fs.readFileSync(jsPath, 'utf8');

// Only run once
if (!js.includes('barForm')) {
    
    // Add variables at the top
    const varsReplacement = `
const menuForm = $("menuForm");
const barForm = $("barForm");
const barMessage = $("barMessage");
const barAdminList = $("barAdminList");
const barSubmitBtn = $("barSubmitBtn");
const barSearchInput = $("barSearchInput");
const barFilterCategory = $("barFilterCategory");
let editingBarId = null;
`;
    js = js.replace('const menuForm = $("menuForm");', varsReplacement);
    
    // In applyMenuFilters, only show menu categories
    const oldApplyMenu = `const filtered = allMenuItems.filter((item) => {
    const matchesSearch =`;
    
    const newApplyMenu = `const filtered = allMenuItems.filter((item) => {
    const isMenuCat = ['starters', 'main-course', 'beverages'].includes(item.category);
    if (!isMenuCat) return false;
    const matchesSearch =`;
    js = js.replace(oldApplyMenu, newApplyMenu);
    
    // Add applyBarFilters and renderBarAdminList
    const barLogic = `
function applyBarFilters() {
  const searchText = (barSearchInput?.value || "").toLowerCase().trim();
  const selectedCategory = barFilterCategory?.value || "all";

  const filtered = allMenuItems.filter((item) => {
    const isBarCat = ['cocktails', 'wines', 'spirits'].includes(item.category);
    if (!isBarCat) return false;

    const matchesSearch =
      (item.name || "").toLowerCase().includes(searchText) ||
      (item.badge || "").toLowerCase().includes(searchText) ||
      (item.description || "").toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderBarAdminList(filtered);
}

function renderBarAdminList(menuItems) {
  if (!barAdminList) return;
  barAdminList.innerHTML = "";
  if (!menuItems.length) {
    barAdminList.innerHTML = \`<p class="empty-text">No bar items found</p>\`;
    return;
  }
  menuItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "manage-card";
    const imageUrl = item.imagePath ? \`http://localhost:8080\${item.imagePath}\` : "";
    card.innerHTML = \`
      \${imageUrl ? \`<img src="\${imageUrl}" class="gallery-thumb" alt="\${escapeJs(item.name)}">\` : ""}
      <h4>\${item.name || ""}</h4>
      <p><strong>Category:</strong> \${item.category || ""}</p>
      <p><strong>Price:</strong> ₹\${item.price || 0}</p>
      <p><strong>Badge:</strong> \${item.badge || ""}</p>
      <p>\${item.description || ""}</p>
      <div class="action-buttons">
        <button class="small-btn confirm-btn" onclick="editBarItem(\${item.id}, '\${escapeJs(item.name)}', '\${escapeJs(item.category)}', '\${item.price}', '\${escapeJs(item.badge)}', '\${escapeJs(item.description)}')">Edit</button>
        <button class="small-btn delete-btn" onclick="deleteMenuItem(\${item.id})">Delete</button>
      </div>
    \`;
    barAdminList.appendChild(card);
  });
}

function editBarItem(id, name, category, price, badge, description) {
  editingBarId = id;
  $("barName").value = name;
  $("barCategory").value = category;
  $("barPrice").value = price;
  $("barBadge").value = badge;
  $("barDescription").value = description;
  if ($("barImage")) $("barImage").value = "";
  if (barSubmitBtn) barSubmitBtn.textContent = "Update Bar Item";
  setMessage(barMessage, "Editing bar item...");
  showToast("Editing bar item", "info");
}

if (barForm) {
  barForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("barName")?.value.trim();
    const category = $("barCategory")?.value;
    const price = $("barPrice")?.value;
    const badge = $("barBadge")?.value.trim();
    const description = $("barDescription")?.value.trim();
    const imageFile = $("barImage")?.files[0];

    if (!name || !category || !price || !description) {
      setMessage(barMessage, "Please fill all bar fields.", "error");
      showToast("Please fill all bar fields", "error");
      return;
    }
    const formData = new FormData();
    formData.append("name", name);
    formData.append("category", category);
    formData.append("price", price);
    formData.append("badge", badge);
    formData.append("description", description);
    if (imageFile) formData.append("image", imageFile);

    try {
      const url = editingBarId ? \`\${API_BASE_URL}/menu/\${editingBarId}/upload\` : \`\${API_BASE_URL}/menu/upload\`;
      const response = await fetch(url, { method: editingBarId ? "PUT" : "POST", body: formData });
      if (!response.ok) throw new Error("Failed to save bar item");
      
      const msg = editingBarId ? "Bar item updated!" : "Bar item added!";
      setMessage(barMessage, msg);
      showToast(msg, "success");
      
      barForm.reset();
      editingBarId = null;
      if (barSubmitBtn) barSubmitBtn.textContent = "Add Bar Item";
      
      await loadMenuItems();
    } catch (error) {
      setMessage(barMessage, "Failed to save bar item", "error");
      showToast("Failed to save bar item", "error");
    }
  });
}

if (barSearchInput) barSearchInput.addEventListener("input", applyBarFilters);
if (barFilterCategory) barFilterCategory.addEventListener("change", applyBarFilters);
`;

    js = js.replace('function applyMenuFilters() {', barLogic + '\nfunction applyMenuFilters() {');
    
    // Update loadMenuItems to also call applyBarFilters
    const oldLoadMenuEnd = `animateCounter(menuItemsEl, allMenuItems.length);
    applyMenuFilters();
  } catch (error) {`;
    const newLoadMenuEnd = `animateCounter(menuItemsEl, allMenuItems.length);
    applyMenuFilters();
    if(typeof applyBarFilters === 'function') applyBarFilters();
  } catch (error) {`;
    js = js.replace(oldLoadMenuEnd, newLoadMenuEnd);
    
    fs.writeFileSync(jsPath, js);
    console.log('admin.js updated successfully.');
} else {
    console.log('admin.js already contains barForm logic.');
}


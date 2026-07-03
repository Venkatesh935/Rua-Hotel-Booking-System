const fs = require('fs');
const path = require('path');

const adminHtmlPath = path.join(__dirname, 'admin.html');
let html = fs.readFileSync(adminHtmlPath, 'utf8');

// The file currently has this cut off:
/*
          <div class="form-group">
            <label for="itemName">Item Name</label>
            <input type="text" id="itemName" placeholder="Enter item name" />
          </div>


    <section class="admin-card" id="gallery-management">
*/

const missingBlock = `          <div class="form-group">
            <label for="itemCategory">Category</label>
            <select id="itemCategory">
              <option value="">Select category</option>
              <option value="starters">Starters</option>
              <option value="main-course">Main Course</option>
              <option value="beverages">Beverages</option>
              <option value="cocktails">Cocktails</option>
              <option value="wines">Wines</option>
              <option value="spirits">Spirits</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="itemPrice">Price</label>
            <input type="number" id="itemPrice" placeholder="Enter price" />
          </div>

          <div class="form-group">
            <label for="itemBadge">Badge</label>
            <input type="text" id="itemBadge" placeholder="Items at ₹49 / Special / Popular" />
          </div>
        </div>

        <div class="form-group">
          <label for="itemDescription">Description</label>
          <textarea id="itemDescription" rows="4" placeholder="Enter description"></textarea>
        </div>

        <div class="form-group">
          <label for="menuImage">Upload Menu Image</label>
          <input type="file" id="menuImage" accept="image/*" />
        </div>

        <button type="submit" class="admin-btn" id="menuSubmitBtn">Add Menu Item</button>
        <p id="menuMessage" class="form-message"></p>
      </form>

      <div class="manage-list-section">
        <h3>Manage Menu Items</h3>

        <div class="manage-toolbar">
          <input type="text" id="menuSearchInput" class="manage-search" placeholder="Search menu item...">

          <select id="menuFilterCategory" class="manage-filter">
            <option value="all">All Categories</option>
            <option value="starters">Starters</option>
            <option value="main-course">Main Course</option>
            <option value="beverages">Beverages</option>
            <option value="cocktails">Cocktails</option>
            <option value="wines">Wines</option>
            <option value="spirits">Spirits</option>
          </select>
        </div>

        <div id="menuAdminList" class="manage-grid"></div>
      </div>
    </section>

`;

html = html.replace(
    /<input type="text" id="itemName" placeholder="Enter item name" \/>\s*<\/div>\s*<section class="admin-card" id="gallery-management">/s,
    `<input type="text" id="itemName" placeholder="Enter item name" />\n          </div>\n${missingBlock}    <section class="admin-card" id="gallery-management">`
);

fs.writeFileSync(adminHtmlPath, html);
console.log('admin.html restored successfully.');

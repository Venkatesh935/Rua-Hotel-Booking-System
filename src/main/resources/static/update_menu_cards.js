const fs = require('fs');
const path = require('path');

const scriptPath = path.join(__dirname, 'script.js');
let js = fs.readFileSync(scriptPath, 'utf8');

// Update renderMenuItems
const menuCardRegex = /card\.innerHTML = `[\s\S]*?`;/g;

// We need to replace the innerHTML assignment in renderMenuItems and renderBarItems.
// Let's replace the one in loadMenu/renderMenuItems first.
// It looks like:
/*
    card.innerHTML = `
      <div class="menu-card-content">
        <span class="menu-badge">${item.badge || item.category}</span>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-bottom">
          <span class="menu-price">₹${item.price}</span>
        </div>
      </div>
    `;
*/

const newMenuCardHTML = `
    const imageUrl = item.imagePath ? \`http://localhost:8080\${item.imagePath}\` : '';
    card.innerHTML = \`
      \${imageUrl ? \`<div class="menu-image-container"><img src="\${imageUrl}" alt="\${item.name}" class="menu-card-image"></div>\` : ''}
      <div class="menu-card-content">
        <span class="menu-badge">\${item.badge || item.category}</span>
        <h3>\${item.name}</h3>
        <p>\${item.description}</p>
        <div class="menu-bottom">
          <span class="menu-price">₹\${item.price}</span>
          <button class="small-btn order-btn" onclick="orderItem('\${item.name.replace(/'/g, "\\\\'")}')">Order</button>
        </div>
      </div>
    \`;
`;

// It's safer to just re-write the render function using regex or string replacement.
// Since we have renderBarItems and renderMenu (or whatever the main one is called), let's just find the menu-card-content block.

js = js.replace(/card\.innerHTML = `\s*<div class="menu-card-content">[\s\S]*?<\/div>\s*`;/g, newMenuCardHTML);

// Add orderItem function if not exists
if (!js.includes('function orderItem')) {
    js += `
window.orderItem = function(itemName) {
    showToast(itemName + " added to your order!", "success");
};
`;
}

fs.writeFileSync(scriptPath, js);
console.log('script.js updated successfully.');

// Now style.css
const stylePath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(stylePath, 'utf8');

const newCSS = `
/* ========================================= */
/*       MENU CARD IMAGES & ORDER BUTTON     */
/* ========================================= */
.menu-card {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.menu-image-container {
  width: 100%;
  height: 200px;
  overflow: hidden;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.menu-card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.menu-card:hover .menu-card-image {
  transform: scale(1.05);
}
.order-btn {
  background: linear-gradient(135deg, #c9a063, #e5c385);
  color: #111a24;
  border: none;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}
.order-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(201, 160, 99, 0.4);
}
.menu-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}
`;

if (!css.includes('MENU CARD IMAGES')) {
    fs.appendFileSync(stylePath, '\n' + newCSS);
}
console.log('style.css updated successfully.');

const fs = require('fs');
const path = require('path');

// 1. Update index.html
const indexPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const oldRatingInput = `<div class="form-group">
            <label>Rating (1-5)</label>
            <input type="number" id="reviewRating" min="1" max="5" required placeholder="5" />
          </div>`;

const newRatingInput = `<div class="form-group">
            <label>Rating</label>
            <div class="star-rating" id="starRating">
              <span data-value="1" class="active">★</span>
              <span data-value="2" class="active">★</span>
              <span data-value="3" class="active">★</span>
              <span data-value="4" class="active">★</span>
              <span data-value="5" class="active">★</span>
            </div>
            <input type="hidden" id="reviewRating" value="5" required />
          </div>`;

html = html.replace(oldRatingInput, newRatingInput);
fs.writeFileSync(indexPath, html);
console.log('index.html updated successfully.');

// 2. Update style.css
const stylePath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(stylePath, 'utf8');

const newCSS = `
/* ========================================= */
/*             STAR RATING UI                */
/* ========================================= */
.star-rating {
  display: flex;
  gap: 5px;
  font-size: 24px;
  cursor: pointer;
  color: #333;
}
.star-rating span {
  transition: color 0.2s;
}
.star-rating span.active, .star-rating span.hover {
  color: #c9a063;
}
`;

if (!css.includes('STAR RATING UI')) {
    fs.appendFileSync(stylePath, '\n' + newCSS);
    console.log('style.css updated successfully.');
}

// 3. Update script.js for star rating logic
const scriptPath = path.join(__dirname, 'script.js');
let js = fs.readFileSync(scriptPath, 'utf8');

const starJs = `
/* Star Rating Logic */
const starRating = document.getElementById('starRating');
const ratingInput = document.getElementById('reviewRating');

if (starRating && ratingInput) {
  const stars = Array.from(starRating.children);
  
  function updateStars(value) {
    stars.forEach(star => {
      if (parseInt(star.dataset.value) <= value) {
        star.classList.add('active');
      } else {
        star.classList.remove('active');
      }
    });
  }

  stars.forEach(star => {
    star.addEventListener('click', (e) => {
      const val = parseInt(e.target.dataset.value);
      ratingInput.value = val;
      updateStars(val);
    });
    
    star.addEventListener('mouseover', (e) => {
      const val = parseInt(e.target.dataset.value);
      stars.forEach(s => {
        if (parseInt(s.dataset.value) <= val) s.classList.add('hover');
        else s.classList.remove('hover');
      });
    });
    
    star.addEventListener('mouseout', () => {
      stars.forEach(s => s.classList.remove('hover'));
    });
  });
}
`;

if (!js.includes('Star Rating Logic')) {
    fs.appendFileSync(scriptPath, '\n' + starJs);
    console.log('script.js updated successfully.');
}

// 4. Update admin.js
const adminJsPath = path.join(__dirname, 'admin.js');
let adminJs = fs.readFileSync(adminJsPath, 'utf8');

// The reviews link in sidebar is: <a href="#reviews">Reviews</a>
// When dashboard loads, it calls loadDashboardData
const oldLoadDashboard = `async function loadDashboardData() {
  await Promise.all([
    loadBookings(),
    loadMenuItems(),
    loadGalleryItems()
  ]);
}`;

const newLoadDashboard = `async function loadDashboardData() {
  await Promise.all([
    loadBookings(),
    loadMenuItems(),
    loadGalleryItems(),
    (typeof loadAdminReviews === 'function' ? loadAdminReviews() : Promise.resolve())
  ]);
}`;

adminJs = adminJs.replace(oldLoadDashboard, newLoadDashboard);

// Make sure loadAdminReviews does NOT use Basic Auth, as it's not needed (permitAll in SecurityConfig)
const oldReviewFetch = `fetch(\`\${API_BASE_URL}/reviews\`, {
      headers: { "Authorization": "Basic " + btoa("admin:admin123") } // Basic auth if needed, or open if no auth for admin yet
    })`;
const newReviewFetch = `fetch(\`\${API_BASE_URL}/reviews\`)`;

adminJs = adminJs.replace(oldReviewFetch, newReviewFetch);

fs.writeFileSync(adminJsPath, adminJs);
console.log('admin.js updated successfully.');

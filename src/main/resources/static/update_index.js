const fs = require('fs');
const path = require('path');

const indexHtmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(indexHtmlPath, 'utf8');

// 1. Add Bar Section
const menuSectionRegex = /(<section class="menu-section" id="menu">[\s\S]*?<\/section>)/;
const barSection = `
  <section class="menu-section" id="bar" style="background: #111a24;">
    <div class="section-header">
      <p class="section-tag">The Bar</p>
      <h2>Explore Our Signature Drinks</h2>
      <p class="menu-subtext">
        A carefully crafted selection of wines, cocktails, and spirits.
      </p>
    </div>

    <div class="menu-filters">
      <button class="filter-btn bar-filter-btn active" data-category="all">All</button>
      <button class="filter-btn bar-filter-btn" data-category="cocktails">Cocktails</button>
      <button class="filter-btn bar-filter-btn" data-category="wines">Wines</button>
      <button class="filter-btn bar-filter-btn" data-category="spirits">Spirits</button>
    </div>

    <div class="menu-grid" id="barGrid"></div>
  </section>
`;

if (!html.includes('id="bar"')) {
    html = html.replace(menuSectionRegex, `$1\n\n${barSection}`);
}

// 2. Add Review Form to Reviews Section
const reviewGridRegex = /(<div class="reviews-grid" id="reviewsGrid">[\s\S]*?<\/div>)/;
const reviewFormHtml = `
    <div class="reviews-grid" id="reviewsGrid">
      <!-- Dynamic reviews will be loaded here -->
    </div>
    
    <div class="review-form-container" style="margin-top: 50px; background: #17212d; padding: 40px; border-radius: 4px; border: 1px solid rgba(255,255,255,0.05);">
      <h3 style="color: #c9a063; margin-bottom: 20px;">Leave a Review</h3>
      <form id="reviewForm" class="booking-form">
        <div class="form-row">
          <div class="form-group">
            <label>Name</label>
            <input type="text" id="reviewName" required placeholder="Your Name" />
          </div>
          <div class="form-group">
            <label>Rating (1-5)</label>
            <input type="number" id="reviewRating" min="1" max="5" required placeholder="5" />
          </div>
        </div>
        <div class="form-group">
          <label>Comment</label>
          <textarea id="reviewComment" rows="3" required placeholder="Tell us about your experience..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Submit Review</button>
        <p id="reviewMessage" style="margin-top:10px;"></p>
      </form>
    </div>
`;
// Replace the hardcoded reviews grid with an empty one + form
const hardcodedReviewsRegex = /<div class="reviews-grid">[\s\S]*?<\/div>/;
if (html.includes('<div class="reviews-grid">')) {
    html = html.replace(hardcodedReviewsRegex, reviewFormHtml);
}

// 3. Add Email to Booking Form
const phoneGroupRegex = /(<div class="form-group">\s*<label for="phoneNumber">Phone Number<\/label>\s*<input type="tel" id="phoneNumber".*?required \/>\s*<\/div>\s*<\/div>)/;
const emailGroup = `
          <div class="form-row">
            <div class="form-group">
              <label for="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="Enter email address" required />
            </div>
            <div class="form-group" style="visibility: hidden;">
              <!-- empty space to keep grid layout -->
            </div>
          </div>
`;
if (!html.includes('id="email"')) {
    html = html.replace(phoneGroupRegex, `$1\n${emailGroup}`);
}

fs.writeFileSync(indexHtmlPath, html);
console.log('index.html updated successfully.');

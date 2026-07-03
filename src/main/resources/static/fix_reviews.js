const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

const replacement = `  <section class="reviews-section" id="reviews">
    <div class="section-header">
      <p class="section-tag">Customer Reviews</p>
      <h2>What Guests Say About Rua</h2>
      <p class="reviews-subtext">
        Inspired by real customer feedback praising ambience, food, service, and cleanliness.
      </p>
    </div>

    
    <div class="reviews-grid" id="reviewsGrid">
      <!-- Hardcoded reviews and dynamic reviews load here -->
      
      <div class="review-card">
        <div class="review-top">
          <h3>Local Guide</h3>
          <span>★★★★★</span>
        </div>
        <p class="review-time">A month ago</p>
        <p class="review-text">
          Ambience is one of the best in the area. Service is excellent and
          the food is great. A very promising dining place with a beautiful setup.
        </p>
      </div>

      <div class="review-card">
        <div class="review-top">
          <h3>Sahana</h3>
          <span>★★★★★</span>
        </div>
        <p class="review-time">A month ago</p>
        <p class="review-text">
          Beautiful and peaceful place to enjoy dinner with family. Great food,
          amazing ambience, and a perfect dine-in experience.
        </p>
      </div>

      <div class="review-card">
        <div class="review-top">
          <h3>Nikitha Hegde</h3>
          <span>★★★★★</span>
        </div>
        <p class="review-time">2 weeks ago</p>
        <p class="review-text">
          Very sweet people, good food, and most importantly everything looks
          clean and well maintained. Definitely recommended.
        </p>
      </div>

      <div class="review-card">
        <div class="review-top">
          <h3>Guest Feedback</h3>
          <span>★★★★★</span>
        </div>
        <p class="review-time">Recent review</p>
        <p class="review-text">
          Awesome food and service with a very good environment and ambience.
          A calm and aesthetic place with great vibes.
        </p>
      </div>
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
            <label>Rating</label>
            <div class="star-rating" id="starRating">
              <span data-value="1" class="active">★</span>
              <span data-value="2" class="active">★</span>
              <span data-value="3" class="active">★</span>
              <span data-value="4" class="active">★</span>
              <span data-value="5" class="active">★</span>
            </div>
            <input type="hidden" id="reviewRating" value="5" required />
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
  </section>`;

// Replace the entire old section
const oldRegex = /<section class="reviews-section" id="reviews">[\s\S]*?<\/section>/;
if (oldRegex.test(html)) {
    html = html.replace(oldRegex, replacement);
    fs.writeFileSync(htmlPath, html);
    console.log("Fixed reviews section structure in index.html");
}

const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

const regex = /<a href="admin-login\.html">Admin<\/a>\s*<p>Top-rated by happy customers<\/p>\s*<\/div>/;

const fixedContent = `<a href="admin-login.html">Admin</a>
      <a href="#contact" class="btn btn-outline">Reserve Table</a>
    </nav>

    <div class="menu-toggle" id="menuToggle">&#9776;</div>
  </header>

  <section class="hero" id="home">
    <div class="hero-slider-track">
      <div class="hero-slide slide-1">
        <div class="banner-content">
          <p class="tag">Premium Dining</p>
          <h1>Where Ambience Meets Taste</h1>
          <p class="hero-text">Experience premium dining with beautiful interiors, cozy vibes, and unforgettable flavors at Rua.</p>
          <div class="hero-buttons">
            <a href="#menu" class="btn btn-primary">View Menu</a>
            <a href="#contact" class="btn btn-secondary">Reserve Table</a>
          </div>
        </div>
      </div>
      <div class="hero-slide slide-2">
        <div class="banner-content">
          <p class="tag">Signature Drinks</p>
          <h1>The Perfect Evening</h1>
          <p class="hero-text">Explore our curated selection of cocktails, wines, and spirits at the Rua Bar.</p>
          <div class="hero-buttons">
            <a href="#bar" class="btn btn-primary">View Bar Menu</a>
          </div>
        </div>
      </div>
      <div class="hero-slide slide-3">
        <div class="banner-content">
          <p class="tag">Family Friendly</p>
          <h1>Memories Around The Table</h1>
          <p class="hero-text">A calm, aesthetic, and welcoming environment perfect for family dinners and special dates.</p>
          <div class="hero-buttons">
            <a href="#contact" class="btn btn-primary">Book Now</a>
          </div>
        </div>
      </div>
    </div>
    <div class="overlay"></div>
  </section>

  <section class="highlights">
    <div class="highlight-card">
      <h3>4.9 ★</h3>
      <p>Top-rated by happy customers</p>
    </div>`;

if (regex.test(html)) {
    html = html.replace(regex, fixedContent);
    fs.writeFileSync(htmlPath, html);
    console.log("Fixed index.html structure using regex.");
} else {
    console.log("Could not find the broken anchor point in index.html with regex!");
}

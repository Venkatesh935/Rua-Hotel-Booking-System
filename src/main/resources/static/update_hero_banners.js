const fs = require('fs');
const path = require('path');

// ======================================
// 1. UPDATE INDEX.HTML
// ======================================
const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

const oldHero = `<div class="hero-slideshow">
      <div class="hero-slide slide-1"></div>
      <div class="hero-slide slide-2"></div>
      <div class="hero-slide slide-3"></div>
      <div class="hero-slide slide-4"></div>
    </div>`;

const newHero = `<div class="hero-slider-track">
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
    </div>`;

// We also need to remove the static .hero-content since it's now inside the slides
const staticHeroContent = `<div class="hero-content">
      <p class="tag">4.9 ★ Rated Restaurant in Rajanukunte, Bengaluru</p>
      <h1>Where Ambience Meets Taste</h1>
      <p class="hero-text">
        Experience premium dining with beautiful interiors, cozy vibes,
        and unforgettable flavors at Rua.
      </p>

      <div class="hero-buttons">
        <a href="#menu" class="btn btn-primary">View Menu</a>
        <a href="#contact" class="btn btn-secondary">Reserve Table</a>
      </div>
    </div>`;

html = html.replace(oldHero, newHero);
html = html.replace(staticHeroContent, '');
fs.writeFileSync(htmlPath, html);
console.log('index.html updated successfully.');


// ======================================
// 2. UPDATE STYLE.CSS
// ======================================
const cssPath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');

// Remove old fadeZoom slideshow CSS
css = css.replace(/\/\* HERO AUTO-SCROLL SLIDESHOW \*\/[\s\S]*?(?=\/\*|$)/, '');

const newCSS = `
/* ========================================= */
/*       HERO AUTO-SCROLL BANNERS            */
/* ========================================= */
.hero {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  padding: 0;
}

.hero .overlay {
  position: absolute;
  inset: 0;
  background: rgba(17, 26, 36, 0.7);
  z-index: 1;
  pointer-events: none;
}

.hero-slider-track {
  display: flex;
  width: 300%; /* 3 slides */
  height: 100%;
  position: absolute;
  inset: 0;
  z-index: 0;
  animation: slideLeft 15s infinite;
}

.hero-slide {
  width: 33.3333%; /* 100% / 3 */
  height: 100%;
  background-position: center;
  background-size: cover;
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 8%;
}

.slide-1 {
  background-image: url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1920&q=80');
}
.slide-2 {
  background-image: url('https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1920&q=80');
}
.slide-3 {
  background-image: url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80');
}

.banner-content {
  position: relative;
  z-index: 2;
  max-width: 650px;
}
.banner-content h1 {
  font-size: 3.5rem;
  font-family: 'Playfair Display', serif;
  margin: 10px 0 20px;
  line-height: 1.2;
}
.banner-content .tag {
  display: inline-block;
  padding: 6px 14px;
  background: rgba(212, 175, 55, 0.15);
  color: #d4af37;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
}
.banner-content .hero-text {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 30px;
  line-height: 1.6;
}

@keyframes slideLeft {
  0%, 25% { transform: translateX(0); }
  33%, 58% { transform: translateX(-33.3333%); }
  66%, 91% { transform: translateX(-66.6666%); }
  100% { transform: translateX(0); }
}

@media (max-width: 768px) {
  .banner-content h1 { font-size: 2.5rem; }
}
`;

fs.appendFileSync(cssPath, '\n' + newCSS);
console.log('style.css updated successfully.');

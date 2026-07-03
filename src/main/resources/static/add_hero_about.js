const fs = require('fs');
const path = require('path');

// 1. UPDATE INDEX.HTML
const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

const heroAboutHTML = `
  <div class="hero-about-text">
    <div class="about-divider"><span>About Hotel</span></div>
    <p class="hotel-desc">Rua is a premium destination crafted for those who appreciate beautiful ambience, delicious flavors, and quality time. Our space is designed to feel peaceful, stylish, and welcoming for every occasion.</p>
    <p class="hotel-tagline">Where Ambience Meets Taste</p>
  </div>
</section>`;

// Replace the closing tag of the hero section with the new HTML
if (!html.includes('hero-about-text')) {
    html = html.replace(/<\/div>\s*<\/section>/, '</div>\n' + heroAboutHTML);
    fs.writeFileSync(htmlPath, html);
    console.log("index.html updated successfully.");
} else {
    console.log("index.html already has hero-about-text.");
}

// 2. UPDATE STYLE.CSS
const cssPath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');

// Change .hero-carousel to use flex-direction column
css = css.replace(/\.hero-carousel\s*\{[\s\S]*?\}/, (match) => {
    return match.replace('align-items: center;', 'align-items: center;\n  flex-direction: column;\n  gap: 30px;\n  padding-top: 80px;');
});

const heroAboutCSS = `
/* ========================================= */
/*       HERO ABOUT TEXT (BELOW SLIDER)      */
/* ========================================= */
.hero-about-text {
  position: relative;
  z-index: 2;
  text-align: center;
  color: white;
  width: 90%;
  max-width: 800px;
  animation: fadeIn 1s ease-in-out;
}

.about-divider {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.about-divider::before,
.about-divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.4);
}

.about-divider span {
  padding: 0 20px;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: #c9a063;
  font-weight: 500;
}

.hotel-desc {
  font-size: 1.15rem;
  line-height: 1.6;
  margin: 0 0 15px 0;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 300;
}

.hotel-tagline {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-style: italic;
  color: #c9a063;
  margin: 0;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
  .hotel-tagline { font-size: 1.5rem; }
  .hotel-desc { font-size: 1rem; }
}
`;

if (!css.includes('HERO ABOUT TEXT (BELOW SLIDER)')) {
    fs.appendFileSync(cssPath, '\n' + heroAboutCSS);
    console.log("style.css updated successfully.");
}

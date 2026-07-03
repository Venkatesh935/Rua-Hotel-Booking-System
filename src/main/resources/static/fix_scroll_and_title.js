const fs = require('fs');
const path = require('path');

// ======================================
// 1. UPDATE INDEX.HTML (Add Rua Hotel Title)
// ======================================
const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

const titleHTML = `
  <h1 class="hero-main-title">Rua Hotel</h1>
  <div class="carousel-container">`;

if (!html.includes('hero-main-title')) {
    html = html.replace('<div class="carousel-container">', titleHTML);
    fs.writeFileSync(htmlPath, html);
    console.log("index.html updated with Rua Hotel title.");
}

// ======================================
// 2. UPDATE SCRIPT.JS (Fix Auto-scroll)
// ======================================
const jsPath = path.join(__dirname, 'script.js');
let js = fs.readFileSync(jsPath, 'utf8');

// Replace DOMContentLoaded with an IIFE so it actually executes
if (js.includes('document.addEventListener(\'DOMContentLoaded\', () => {')) {
    js = js.replace('document.addEventListener(\'DOMContentLoaded\', () => {', '(function() {');
    js = js.replace('}); // End DOMContentLoaded for slider', '})(); // End slider logic');
    fs.writeFileSync(jsPath, js);
    console.log("script.js updated to fix auto-scroll.");
}

// ======================================
// 3. UPDATE STYLE.CSS
// ======================================
const cssPath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');

// Fix mobile active class
css = css.replace('.nav-links.mobile-active {\n    transform: translateY(0);\n    opacity: 1;\n    visibility: visible;\n  }', 
  '.nav-links.mobile-active {\n    transform: translateY(0) !important;\n    opacity: 1 !important;\n    visibility: visible !important;\n    display: flex !important;\n  }');

const extraCSS = `
/* ========================================= */
/*       HERO MAIN TITLE (ABOVE SLIDER)      */
/* ========================================= */
.hero-main-title {
  color: #fff;
  font-family: 'Playfair Display', serif;
  font-size: 3.5rem;
  margin: 0 0 20px 0;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.8);
  position: relative;
  z-index: 2;
  text-align: center;
  letter-spacing: 2px;
}

@media (max-width: 768px) {
  .hero-main-title {
    font-size: 2.5rem;
    margin-top: 20px;
  }
}
`;

if (!css.includes('HERO MAIN TITLE (ABOVE SLIDER)')) {
    fs.appendFileSync(cssPath, '\n' + extraCSS);
    console.log("style.css updated.");
}

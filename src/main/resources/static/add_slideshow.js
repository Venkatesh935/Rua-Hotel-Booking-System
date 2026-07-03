const fs = require('fs');
const path = require('path');

// ======================================
// 1. UPDATE INDEX.HTML
// ======================================
const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

const oldHero = `<section class="hero" id="home">
    <div class="overlay"></div>`;

const newHero = `<section class="hero" id="home">
    <!-- Auto-scrolling Hero Backgrounds -->
    <div class="hero-slideshow">
      <div class="hero-slide slide-1"></div>
      <div class="hero-slide slide-2"></div>
      <div class="hero-slide slide-3"></div>
      <div class="hero-slide slide-4"></div>
    </div>
    
    <div class="overlay"></div>`;

if (!html.includes('hero-slideshow')) {
    html = html.replace(oldHero, newHero);
    fs.writeFileSync(htmlPath, html);
    console.log('index.html updated successfully.');
}

// ======================================
// 2. UPDATE STYLE.CSS
// ======================================
const cssPath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');

// Remove the static background from .hero if it exists
css = css.replace(/background:\s*url\('https:\/\/images\.unsplash\.com.*?center\/cover;/g, '');

const slideshowCSS = `
/* ========================================= */
/*          HERO AUTO-SCROLL SLIDESHOW       */
/* ========================================= */
.hero {
  position: relative;
  overflow: hidden; /* Prevent slider overflow */
}

.hero-slideshow {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.hero-slide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background-position: center;
  background-size: cover;
  opacity: 0;
  animation: fadeZoom 20s infinite;
}

/* 4 Images, 5s each = 20s total */
.slide-1 {
  background-image: url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1920&q=80');
  animation-delay: 0s;
}
.slide-2 {
  background-image: url('https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1920&q=80');
  animation-delay: 5s;
}
.slide-3 {
  background-image: url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80');
  animation-delay: 10s;
}
.slide-4 {
  background-image: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80');
  animation-delay: 15s;
}

@keyframes fadeZoom {
  0% {
    opacity: 0;
    transform: scale(1.0);
  }
  5% {
    opacity: 1;
  }
  25% {
    opacity: 1;
  }
  30% {
    opacity: 0;
    transform: scale(1.05); /* Smooth slow zoom effect */
  }
  100% {
    opacity: 0;
    transform: scale(1.05);
  }
}

.hero .overlay {
  z-index: 1;
}
.hero-content {
  z-index: 2;
  position: relative;
}
`;

if (!css.includes('HERO AUTO-SCROLL SLIDESHOW')) {
    fs.appendFileSync(cssPath, '\n' + slideshowCSS);
    console.log('style.css updated successfully.');
}

const fs = require('fs');
const path = require('path');

// ======================================
// 1. UPDATE INDEX.HTML (Add comments)
// ======================================
const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// Add comment to slides
const slideCommentStr = `      <!-- Slide 3 -->
      <div class="carousel-slide">
        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80" alt="Family Friendly">
        <div class="carousel-overlay"></div>
        <div class="slide-content">
          <span class="slide-tag">Family Friendly</span>
          <h2>Memories Around The Table</h2>
          <p>A calm, aesthetic, and welcoming environment perfect for family dinners and special dates.</p>
        </div>
      </div>
      
      <!-- IN THE FUTURE: You can copy a Slide block from above and paste it here to add more banners -->`;

html = html.replace(/<!-- Slide 3 -->[\s\S]*?<\/div>\s*<\/div>/, slideCommentStr);

// Add comment to indicators
const indicatorCommentStr = `<div class="indicator active"><div class="progress"></div></div>
        <div class="indicator"><div class="progress"></div></div>
        <div class="indicator"><div class="progress"></div></div>
        
        <!-- IN THE FUTURE: Add another <div class="indicator"><div class="progress"></div></div> here for each new banner -->`;

html = html.replace(/<div class="indicator active"><div class="progress"><\/div><\/div>\s*<div class="indicator"><div class="progress"><\/div><\/div>\s*<div class="indicator"><div class="progress"><\/div><\/div>/, indicatorCommentStr);

fs.writeFileSync(htmlPath, html);
console.log("index.html comments added.");


// ======================================
// 2. UPDATE SCRIPT.JS (Fix global ID clash)
// ======================================
const jsPath = path.join(__dirname, 'script.js');
let js = fs.readFileSync(jsPath, 'utf8');

// Wrap the slider logic in a DOMContentLoaded to prevent global ID variable clash
const oldSliderLogicStart = `const carouselSlides = document.querySelectorAll('.carousel-slide');`;
const newSliderLogicStart = `document.addEventListener('DOMContentLoaded', () => {
  const carouselSlides = document.querySelectorAll('.carousel-slide');`;

const oldSliderLogicEnd = `  resetInterval();
}`;
const newSliderLogicEnd = `  resetInterval();
}
}); // End DOMContentLoaded for slider`;

if (js.includes(oldSliderLogicStart) && !js.includes('DOMContentLoaded', js.indexOf('carouselSlides'))) {
    js = js.replace(oldSliderLogicStart, newSliderLogicStart);
    js = js.replace(oldSliderLogicEnd, newSliderLogicEnd);
    fs.writeFileSync(jsPath, js);
    console.log("script.js updated to fix arrow clicks.");
}


// ======================================
// 3. UPDATE STYLE.CSS (Fix mobile nav & scroll behavior)
// ======================================
const cssPath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');

// 3a. Navbar absolute positioning
// Replace `position: fixed;` with `position: absolute;` in .navbar
css = css.replace(/\.navbar\s*\{[\s\S]*?\}/g, (match) => {
    return match.replace('position: fixed;', 'position: absolute;');
});

// 3b. Fix mobile flex-direction
// In the first mobile media query, remove flex-direction: column from .navbar
css = css.replace(/@media \(max-width: 768px\) \{[\s\S]*?\.navbar\s*\{[\s\S]*?\}/g, (match) => {
    return match.replace(/flex-direction:\s*column;/g, 'flex-direction: row;').replace(/justify-content:\s*center;/g, 'justify-content: space-between;');
});

// If the above didn't catch the rogue .navbar { flex-direction: column; }, let's forcefully override it at the end of the file.
const overrideCSS = `
/* ========================================= */
/*       NAVBAR SCROLL & MOBILE OVERRIDES    */
/* ========================================= */
@media (max-width: 768px) {
  .navbar {
    flex-direction: row !important;
    justify-content: space-between !important;
    align-items: center !important;
    padding: 15px 5% !important;
  }
}
`;

if (!css.includes('NAVBAR SCROLL & MOBILE OVERRIDES')) {
    css += '\n' + overrideCSS;
}

fs.writeFileSync(cssPath, css);
console.log("style.css updated to fix mobile nav and scroll behavior.");

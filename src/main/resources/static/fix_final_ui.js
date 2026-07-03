const fs = require('fs');
const path = require('path');

// ======================================
// 1. UPDATE STYLE.CSS
// ======================================
const cssPath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');

const finalFixCSS = `
/* ========================================= */
/*       FINAL LAYOUT OVERRIDES (CRITICAL)   */
/* ========================================= */
.hero-carousel {
  flex-direction: column !important;
  justify-content: center !important;
  gap: 30px !important;
  padding-top: 80px !important;
}

@media (max-width: 768px) {
  .hero-carousel {
    padding-top: 100px !important;
  }
  
  .nav-links.mobile-active {
    position: absolute !important;
    top: 100% !important;
    left: 0 !important;
    width: 100% !important;
    background: #0d131a !important;
    padding: 20px 0 !important;
    flex-direction: column !important;
    display: flex !important;
    transform: translateY(0) !important;
    opacity: 1 !important;
    visibility: visible !important;
    z-index: 9999 !important;
    box-shadow: 0 10px 20px rgba(0,0,0,0.5) !important;
  }
}
`;

if (!css.includes('FINAL LAYOUT OVERRIDES (CRITICAL)')) {
    fs.appendFileSync(cssPath, '\n' + finalFixCSS);
    console.log("style.css updated with critical overrides.");
}

// ======================================
// 2. UPDATE SCRIPT.JS (Ensure Mobile Logic runs)
// ======================================
const jsPath = path.join(__dirname, 'script.js');
let js = fs.readFileSync(jsPath, 'utf8');

const robustMobileJS = `
/* ========================================= */
/*       ROBUST MOBILE MENU LOGIC            */
/* ========================================= */
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if(menuToggle && navLinks) {
    menuToggle.onclick = function() {
      navLinks.classList.toggle('mobile-active');
    };
    
    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.onclick = function() {
        navLinks.classList.remove('mobile-active');
      };
    });
  }
});
`;

if (!js.includes('ROBUST MOBILE MENU LOGIC')) {
    // Remove the old mobile logic block
    js = js.replace(/\/\* ========================================= \*\/\s*\/\*       MOBILE MENU LOGIC                   \*\/\s*\/\* ========================================= \*\/[\s\S]*?(?=$)/, robustMobileJS);
    fs.writeFileSync(jsPath, js);
    console.log("script.js updated with robust mobile logic.");
}

const fs = require('fs');
const path = require('path');

// ======================================
// 1. UPDATE SCRIPT.JS (For mobile menu)
// ======================================
const jsPath = path.join(__dirname, 'script.js');
let js = fs.readFileSync(jsPath, 'utf8');

const mobileMenuLogic = `
/* ========================================= */
/*       MOBILE MENU LOGIC                   */
/* ========================================= */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if(menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-active');
  });
  
  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-active');
    });
  });
}
`;

if (!js.includes('MOBILE MENU LOGIC')) {
    fs.appendFileSync(jsPath, '\n' + mobileMenuLogic);
    console.log("script.js updated successfully.");
}

// ======================================
// 2. UPDATE STYLE.CSS (For Mobile Menu & Hero Box Layout)
// ======================================
const cssPath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');

const heroUpdates = `
/* ========================================= */
/*       NEW HERO BOX LAYOUT & MOBILE MENU   */
/* ========================================= */
.hero-carousel {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 600px;
  background: url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1920&q=80') center/cover fixed;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-carousel::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(13, 19, 26, 0.7);
  backdrop-filter: blur(8px);
}

.carousel-container {
  position: relative;
  width: 90%;
  max-width: 1200px;
  height: 70vh;
  min-height: 500px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 30px 60px rgba(0,0,0,0.6);
  border: 1px solid rgba(255, 255, 255, 0.15);
  z-index: 2;
  background: #000;
}

/* Fix mobile menu */
@media (max-width: 768px) {
  .menu-toggle {
    display: block !important;
  }
  
  .nav-links {
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: rgba(13, 19, 26, 0.95);
    backdrop-filter: blur(10px);
    padding: 20px 0;
    transform: translateY(-150%);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    border-bottom: 1px solid rgba(255,255,255,0.1);
  }
  
  .nav-links.mobile-active {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }
  
  .carousel-container {
    height: 60vh;
    width: 95%;
  }
}
`;

if (!css.includes('NEW HERO BOX LAYOUT & MOBILE MENU')) {
    fs.appendFileSync(cssPath, '\n' + heroUpdates);
    console.log("style.css updated successfully.");
}

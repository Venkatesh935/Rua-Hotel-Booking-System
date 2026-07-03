const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');

const fitScreenCSS = `
/* ========================================= */
/*       FIT TO SCREEN RESIZING OVERRIDES    */
/* ========================================= */
.hero-carousel {
  gap: 15px !important;
  padding-top: 60px !important;
  justify-content: flex-start !important; /* Start from top to prevent vertical overflow centering issues */
  min-height: 100vh !important;
  height: auto !important; /* Allow growing on mobile if needed, but flex will try to fit */
  padding-bottom: 20px !important;
}

.hero-main-title {
  margin: 10px 0 5px 0 !important;
  font-size: 2.8rem !important; /* Slightly smaller to save space */
}

.carousel-container {
  height: 45vh !important;
  min-height: 350px !important;
  max-height: 500px !important;
  width: 85% !important;
}

.hero-about-text {
  width: 85% !important;
}

.about-divider {
  margin-bottom: 10px !important;
}

.hotel-desc {
  font-size: 1rem !important;
  margin-bottom: 10px !important;
}

.hotel-tagline {
  font-size: 1.6rem !important;
}

/* Adjust the text inside the slides so it doesn't overflow in a smaller box */
.slide-content {
  bottom: 60px !important; /* Move up slightly */
  left: 3% !important;
}

.slide-content h2 {
  font-size: 2.5rem !important;
}

.slide-content p {
  font-size: 1rem !important;
}

.carousel-controls {
  bottom: 15px !important;
}

@media (max-width: 768px) {
  .carousel-container {
    height: 40vh !important;
    min-height: 300px !important;
    width: 95% !important;
  }
  .hero-main-title {
    font-size: 2rem !important;
    margin-top: 60px !important; /* Avoid hitting fixed mobile navbar */
  }
  .slide-content h2 {
    font-size: 1.8rem !important;
  }
}
`;

if (!css.includes('FIT TO SCREEN RESIZING OVERRIDES')) {
    fs.appendFileSync(cssPath, '\n' + fitScreenCSS);
    console.log("style.css updated with fit to screen overrides.");
} else {
    console.log("Overrides already exist.");
}

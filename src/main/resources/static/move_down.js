const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');

const moveDownCSS = `
/* ========================================= */
/*       MOVE EVERYTHING DOWN                */
/* ========================================= */
.hero-carousel {
  padding-top: 130px !important; /* Increased padding to move everything down */
}

@media (max-width: 768px) {
  .hero-carousel {
    padding-top: 150px !important;
  }
}
`;

fs.appendFileSync(cssPath, '\n' + moveDownCSS);
console.log("style.css updated to move everything down.");

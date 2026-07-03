const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// The reviews section regex
const reviewSectionRegex = /<section class="reviews-section" id="reviews">[\s\S]*?<\/section>/;

const match = html.match(reviewSectionRegex);
if (match) {
    const reviewsHTML = match[0];
    
    // Remove it from its current position
    html = html.replace(reviewSectionRegex, '');
    
    // Insert it right before the footer
    html = html.replace('<footer class="footer">', reviewsHTML + '\n\n  <footer class="footer">');
    
    fs.writeFileSync(htmlPath, html);
    console.log("Moved reviews section to the bottom.");
} else {
    console.log("Could not find reviews section.");
}

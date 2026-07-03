const fs = require('fs');
const path = require('path');

// 1. Update style.css
const stylePath = path.join(__dirname, 'style.css');
let styleCss = fs.readFileSync(stylePath, 'utf8');

const styleMediaQueries = `
/* ========================================= */
/*       MOBILE RESPONSIVENESS (style.css)   */
/* ========================================= */
@media (max-width: 992px) {
  .highlights, .service-grid, .menu-grid, .gallery-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
  .about-preview, .about-detailed-container, .contact-booking-wrapper, .reviews-grid {
    grid-template-columns: 1fr !important;
  }
  .choose-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
}

@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    padding: 15px 5%;
    gap: 15px;
  }
  .nav-links {
    flex-wrap: wrap;
    justify-content: center;
    gap: 15px;
  }
  .hero h1 {
    font-size: 2.5rem;
  }
  .hero p {
    font-size: 1rem;
  }
  .highlights, .service-grid, .menu-grid, .gallery-grid, .choose-grid, .about-stats, .form-row {
    grid-template-columns: 1fr !important;
  }
  section {
    padding: 60px 5%;
  }
  .highlights {
    padding: 60px 5%;
  }
  .contact-booking-wrapper {
    gap: 30px;
  }
  .menu-filters, .gallery-filters {
    flex-wrap: wrap;
    justify-content: center;
  }
  .footer {
    padding: 30px 5%;
  }
}
`;

if (!styleCss.includes('MOBILE RESPONSIVENESS (style.css)')) {
    fs.appendFileSync(stylePath, '\n' + styleMediaQueries);
}

// 2. Update admin.css
const adminPath = path.join(__dirname, 'admin.css');
let adminCss = fs.readFileSync(adminPath, 'utf8');

const adminMediaQueries = `
/* ========================================= */
/*       MOBILE RESPONSIVENESS (admin.css)   */
/* ========================================= */
@media (max-width: 992px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
  .admin-layout {
    grid-template-columns: 200px 1fr !important;
  }
}

@media (max-width: 768px) {
  .admin-layout {
    grid-template-columns: 1fr !important;
    display: flex;
    flex-direction: column;
  }
  .sidebar {
    position: relative;
    width: 100%;
    min-height: auto;
    padding: 20px;
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }
  .sidebar-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .sidebar-nav a {
    margin-bottom: 0;
    padding: 8px 15px;
  }
  .stats-grid, .form-row {
    grid-template-columns: 1fr !important;
  }
  .admin-main {
    padding: 20px;
  }
  .table-wrapper {
    overflow-x: auto;
  }
  .manage-toolbar {
    flex-direction: column;
  }
}
`;

if (!adminCss.includes('MOBILE RESPONSIVENESS (admin.css)')) {
    fs.appendFileSync(adminPath, '\n' + adminMediaQueries);
}

console.log('Mobile media queries applied successfully.');

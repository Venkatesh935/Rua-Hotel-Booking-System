const fs = require('fs');
const path = require('path');

// =======================
// 1. UPDATE INDEX.HTML
// =======================
const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// Replace the slides inside carouselSlides
const slidesRegex = /<div class="carousel-slides" id="carouselSlides">[\s\S]*?<\/div>\s*<!-- Bottom Controls -->/;
const emptySlides = `<div class="carousel-slides" id="carouselSlides">
      <!-- Dynamic Banners will be injected here by script.js -->
    </div>

    <!-- Bottom Controls -->`;
if (slidesRegex.test(html)) {
    html = html.replace(slidesRegex, emptySlides);
}

// Replace the indicators
const indicatorsRegex = /<div class="carousel-indicators" id="carouselIndicators">[\s\S]*?<\/div>\s*<!-- Nav Arrows -->/;
const emptyIndicators = `<div class="carousel-indicators" id="carouselIndicators">
        <!-- Dynamic Indicators will be injected here by script.js -->
      </div>
      
      <!-- Nav Arrows -->`;
if (indicatorsRegex.test(html)) {
    html = html.replace(indicatorsRegex, emptyIndicators);
}

fs.writeFileSync(htmlPath, html);
console.log("index.html emptied for dynamic banners.");


// =======================
// 2. UPDATE SCRIPT.JS
// =======================
const jsPath = path.join(__dirname, 'script.js');
let js = fs.readFileSync(jsPath, 'utf8');

const dynamicBannerScript = `
/* ========================================= */
/*       DYNAMIC HERO CAROUSEL LOGIC         */
/* ========================================= */
(function() {
  const carouselSlidesContainer = document.getElementById('carouselSlides');
  const carouselIndicatorsContainer = document.getElementById('carouselIndicators');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');

  if (carouselSlidesContainer && carouselIndicatorsContainer) {
    
    // Fetch banners from database
    fetch('/api/banner')
      .then(res => res.json())
      .then(banners => {
          if (banners.length === 0) {
              // Fallback if no banners in DB
              carouselSlidesContainer.innerHTML = \`<div class="carousel-slide active">
                  <img src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1920&q=80" alt="Placeholder">
                  <div class="carousel-overlay"></div>
                  <div class="slide-content">
                    <span class="slide-tag">Welcome</span>
                    <h2>Add Banners in Admin</h2>
                    <p>Log into the admin panel to upload your first dynamic banner.</p>
                  </div>
                </div>\`;
              carouselIndicatorsContainer.innerHTML = \`<div class="indicator active"><div class="progress"></div></div>\`;
              return;
          }

          // Build Slides HTML
          let slidesHTML = '';
          let indicatorsHTML = '';
          
          banners.forEach((banner, index) => {
              const activeClass = index === 0 ? 'active' : '';
              slidesHTML += \`
                <div class="carousel-slide \${activeClass}">
                  <img src="\${banner.imagePath}" alt="\${banner.title}">
                  <div class="carousel-overlay"></div>
                  <div class="slide-content">
                    <span class="slide-tag">\${banner.tag}</span>
                    <h2>\${banner.title}</h2>
                    <p>\${banner.description}</p>
                  </div>
                </div>
              \`;
              
              indicatorsHTML += \`<div class="indicator \${activeClass}"><div class="progress"></div></div>\`;
          });
          
          carouselSlidesContainer.innerHTML = slidesHTML;
          carouselIndicatorsContainer.innerHTML = indicatorsHTML;
          
          initSlider(); // Initialize the slider logic now that elements exist
      })
      .catch(err => console.error("Error fetching banners:", err));

      
    function initSlider() {
        const carouselSlides = document.querySelectorAll('.carousel-slide');
        const carouselIndicators = document.querySelectorAll('.indicator');
        
        let currentSlide = 0;
        let slideInterval;
        const TIME_PERIOD = 5000;

        function goToSlide(index) {
          currentSlide = (index + carouselSlides.length) % carouselSlides.length;
          
          carouselSlides.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentSlide);
          });
          
          carouselIndicators.forEach((ind, i) => {
            ind.classList.remove('active', 'completed');
            if (i < currentSlide) {
              ind.classList.add('completed');
            } else if (i === currentSlide) {
              ind.classList.add('active');
            }
          });
          
          resetInterval();
        }

        function nextSlide() { goToSlide(currentSlide + 1); }
        function prevSlide() { goToSlide(currentSlide - 1); }

        function resetInterval() {
          clearInterval(slideInterval);
          carouselIndicators.forEach(ind => {
            const prog = ind.querySelector('.progress');
            if(prog) {
              prog.style.animation = 'none';
              prog.offsetHeight; 
              prog.style.animation = null; 
            }
          });
          slideInterval = setInterval(nextSlide, TIME_PERIOD);
        }

        if(prevBtn) prevBtn.onclick = prevSlide;
        if(nextBtn) nextBtn.onclick = nextSlide;
        
        carouselIndicators.forEach((ind, i) => {
          ind.onclick = () => goToSlide(i);
        });

        resetInterval();
    }
  }
})();
`;

// Remove the old IIFE slider logic entirely
const oldSliderRegex = /\(\s*function\(\)\s*\{\s*const carouselSlides = document\.querySelectorAll\('\.carousel-slide'\);[\s\S]*?\}\)\(\);\s*\/\/\s*End slider logic/g;
if (oldSliderRegex.test(js)) {
    js = js.replace(oldSliderRegex, dynamicBannerScript);
    fs.writeFileSync(jsPath, js);
    console.log("script.js updated with dynamic banner fetch.");
}

const fs = require('fs');
const path = require('path');

// 1. Update index.html
const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

const heroRegex = /<section class="hero" id="home">[\s\S]*?<\/section>/;

const newHeroHTML = `<section class="hero-carousel" id="home">
  <div class="carousel-container">
    
    <div class="carousel-slides" id="carouselSlides">
      <!-- Slide 1 -->
      <div class="carousel-slide active">
        <img src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1920&q=80" alt="Premium Dining">
        <div class="carousel-overlay"></div>
        <div class="slide-content">
          <span class="slide-tag">Rua Restaurant</span>
          <h2>Where Ambience Meets Taste</h2>
          <p>Experience premium dining with beautiful interiors, cozy vibes, and unforgettable flavors at Rua.</p>
        </div>
      </div>
      <!-- Slide 2 -->
      <div class="carousel-slide">
        <img src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1920&q=80" alt="Signature Drinks">
        <div class="carousel-overlay"></div>
        <div class="slide-content">
          <span class="slide-tag">Signature Drinks</span>
          <h2>The Perfect Evening</h2>
          <p>Explore our curated selection of cocktails, wines, and spirits at the Rua Bar.</p>
        </div>
      </div>
      <!-- Slide 3 -->
      <div class="carousel-slide">
        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80" alt="Family Friendly">
        <div class="carousel-overlay"></div>
        <div class="slide-content">
          <span class="slide-tag">Family Friendly</span>
          <h2>Memories Around The Table</h2>
          <p>A calm, aesthetic, and welcoming environment perfect for family dinners and special dates.</p>
        </div>
      </div>
    </div>

    <!-- Bottom Controls -->
    <div class="carousel-controls">
      <!-- Progress Indicators -->
      <div class="carousel-indicators" id="carouselIndicators">
        <div class="indicator active"><div class="progress"></div></div>
        <div class="indicator"><div class="progress"></div></div>
        <div class="indicator"><div class="progress"></div></div>
      </div>
      
      <!-- Nav Arrows -->
      <div class="carousel-nav">
        <button class="nav-btn prev-btn" id="prevSlide">&#10094;</button>
        <button class="nav-btn next-btn" id="nextSlide">&#10095;</button>
      </div>
    </div>

  </div>
</section>`;

if (heroRegex.test(html)) {
    html = html.replace(heroRegex, newHeroHTML);
    fs.writeFileSync(htmlPath, html);
    console.log("index.html updated successfully.");
}

// 2. Update style.css
const cssPath = path.join(__dirname, 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');

// Remove old hero css if exists
css = css.replace(/\/\* HERO AUTO-SCROLL BANNERS \*\/[\s\S]*?(?=\/\*|$)/, '');

const newCSS = `
/* ========================================= */
/*           HERO NEWS-STYLE SLIDER          */
/* ========================================= */
.hero-carousel {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 600px;
  background: #0d131a;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.carousel-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.carousel-slides {
  position: relative;
  width: 100%;
  height: 100%;
}

.carousel-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.5s ease-in-out;
}

.carousel-slide.active {
  opacity: 1;
  visibility: visible;
  z-index: 5;
}

.carousel-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.1) 100%);
}

.slide-content {
  position: absolute;
  bottom: 80px; /* Above the controls */
  left: 5%;
  max-width: 800px;
  color: white;
  z-index: 10;
  padding-right: 20px;
}

.slide-content .slide-tag {
  display: inline-block;
  background: #c9a063;
  color: #111;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 15px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.slide-content h2 {
  font-size: 3.5rem;
  font-family: 'Playfair Display', serif;
  margin: 0 0 10px 0;
  line-height: 1.1;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

.slide-content p {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
}

/* Bottom Controls */
.carousel-controls {
  position: absolute;
  bottom: 30px;
  left: 5%;
  right: 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 20;
}

.carousel-indicators {
  display: flex;
  gap: 8px;
}

.indicator {
  width: 40px;
  height: 4px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 2px;
  overflow: hidden;
  cursor: pointer;
}

.indicator.completed {
  background: #fff;
}

.indicator .progress {
  width: 0%;
  height: 100%;
  background: #fff;
}

.indicator.active .progress {
  animation: progressFill 5s linear forwards;
}

@keyframes progressFill {
  0% { width: 0%; }
  100% { width: 100%; }
}

.carousel-nav {
  display: flex;
  gap: 15px;
}

.nav-btn {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.5);
  color: white;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(5px);
}

.nav-btn:hover {
  background: #c9a063;
  border-color: #c9a063;
}

@media (max-width: 768px) {
  .slide-content h2 { font-size: 2.2rem; }
  .slide-content { bottom: 90px; }
  .carousel-controls { flex-direction: column; align-items: flex-start; gap: 20px; }
  .carousel-nav { align-self: flex-end; margin-top: -50px; }
  .indicator { width: 30px; }
}
`;

fs.appendFileSync(cssPath, '\n' + newCSS);
console.log("style.css updated successfully.");

// 3. Update script.js
const jsPath = path.join(__dirname, 'script.js');
let js = fs.readFileSync(jsPath, 'utf8');

const sliderLogic = `
/* ========================================= */
/*       HERO CAROUSEL LOGIC                 */
/* ========================================= */
const carouselSlides = document.querySelectorAll('.carousel-slide');
const carouselIndicators = document.querySelectorAll('.indicator');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');

if (carouselSlides.length > 0) {
  let currentSlide = 0;
  let slideInterval;
  const TIME_PERIOD = 5000; // 5 seconds

  function goToSlide(index) {
    currentSlide = (index + carouselSlides.length) % carouselSlides.length;
    
    // Update slides
    carouselSlides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
    });
    
    // Update indicators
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
    
    // Hack to restart CSS animation on the active indicator
    carouselIndicators.forEach(ind => {
      const prog = ind.querySelector('.progress');
      prog.style.animation = 'none';
      prog.offsetHeight; /* trigger reflow */
      prog.style.animation = null; 
    });
    
    slideInterval = setInterval(nextSlide, TIME_PERIOD);
  }

  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);
  
  // Click on indicators to jump to slide
  carouselIndicators.forEach((ind, i) => {
    ind.addEventListener('click', () => goToSlide(i));
  });

  resetInterval();
}
`;

if (!js.includes('HERO CAROUSEL LOGIC')) {
    fs.appendFileSync(jsPath, '\n' + sliderLogic);
    console.log("script.js updated successfully.");
}

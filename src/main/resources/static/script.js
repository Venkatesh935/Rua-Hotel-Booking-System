const API_BASE_URL = "http://localhost:8080/api";

let allMenuItems = [];
let allGalleryItems = [];

/* ---------------- NAVBAR ---------------- */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

/* ---------------- TOAST ---------------- */
function showToast(message, type = "success") {
  let container = document.getElementById("toastContainer");

  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 50);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}

/* ---------------- MENU ---------------- */
async function loadMenu() {
  try {
    const res = await fetch(`${API_BASE_URL}/menu`);
    if (!res.ok) {
      throw new Error("Failed to load menu");
    }

    const data = await res.json();
    allMenuItems = Array.isArray(data) ? data : [];
    renderMenuItems(getActiveMenuCategory());
  } catch (err) {
    console.error("Menu load error:", err);

    const menuGrid = document.getElementById("menuGrid");
    if (menuGrid) {
      menuGrid.innerHTML = `
        <p style="text-align:center; width:100%; color:#ccc;">Unable to load menu</p>
      `;
    }
  }
}

function getActiveMenuCategory() {
  const activeBtn = document.querySelector(".filter-btn.active");
  return activeBtn ? activeBtn.getAttribute("data-category") : "all";
}

function renderMenuItems(category = "all") {
  const menuGrid = document.getElementById("menuGrid");
  if (!menuGrid) return;

  menuGrid.innerHTML = "";

  const filteredItems =
    category === "all"
      ? allMenuItems
      : allMenuItems.filter(item => String(item.category || "").toLowerCase() === category.toLowerCase());

  if (!filteredItems.length) {
    menuGrid.innerHTML = `
      <p style="text-align:center; width:100%; color:#ccc;">No menu items available</p>
    `;
    return;
  }

  filteredItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "menu-card";
    card.setAttribute("data-category", item.category || "all");

    
    const imageUrl = item.imagePath ? `http://localhost:8080${item.imagePath}` : '';
    card.innerHTML = `
      ${imageUrl ? `<div class="menu-image-container"><img src="${imageUrl}" alt="${item.name}" class="menu-card-image"></div>` : ''}
      <div class="menu-card-content">
        <span class="menu-badge">${item.badge || item.category}</span>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-bottom">
          <span class="menu-price">₹${item.price}</span>
          <button class="small-btn order-btn" onclick="orderItem('${item.name.replace(/'/g, "\\'")}')">Order</button>
        </div>
      </div>
    `;


    menuGrid.appendChild(card);
  });
}

function setupMenuFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.getAttribute("data-category");
      renderMenuItems(category);
    });
  });
}

/* ---------------- GALLERY ---------------- */
function normalizeGalleryCategory(category) {
  const value = String(category || "").toLowerCase().trim();

  if (value === "interiors") return "interior";
  return value;
}

async function loadGallery() {
  try {
    const res = await fetch(`${API_BASE_URL}/gallery`);
    if (!res.ok) {
      throw new Error("Failed to load gallery");
    }

    const data = await res.json();
    allGalleryItems = Array.isArray(data) ? data : [];
    renderGalleryItems(getActiveGalleryCategory());
  } catch (err) {
    console.error("Gallery load error:", err);

    const galleryContainer = document.getElementById("galleryContainer");
    if (galleryContainer) {
      galleryContainer.innerHTML = `
        <p style="text-align:center; width:100%; color:#ccc;">Unable to load gallery</p>
      `;
    }
  }
}

function getActiveGalleryCategory() {
  const activeBtn = document.querySelector(".gallery-filter-btn.active");
  return activeBtn ? activeBtn.getAttribute("data-gallery") : "all";
}

function renderGalleryItems(category = "all") {
  const galleryContainer = document.getElementById("galleryContainer");
  if (!galleryContainer) return;

  galleryContainer.innerHTML = "";

  const normalizedCategory = normalizeGalleryCategory(category);

  const filteredItems =
    normalizedCategory === "all"
      ? allGalleryItems
      : allGalleryItems.filter(item =>
          normalizeGalleryCategory(item.category) === normalizedCategory
        );

  if (!filteredItems.length) {
    galleryContainer.innerHTML = `
      <p style="text-align:center; width:100%; color:#ccc;">No gallery items found</p>
    `;
    return;
  }

  filteredItems.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "gallery-item gallery-animate";
    div.setAttribute("data-gallery", normalizeGalleryCategory(item.category));
    div.style.animationDelay = `${index * 0.12}s`;

    div.innerHTML = `
      <img src="http://localhost:8080${item.imagePath}" alt="${item.title || ""}" />
      <div class="gallery-overlay">
        <span>${item.category || ""}</span>
      </div>
    `;

    galleryContainer.appendChild(div);
  });

  attachLightboxEvents();
}

function setupGalleryFilters() {
  const galleryButtons = document.querySelectorAll(".gallery-filter-btn");

  galleryButtons.forEach(button => {
    button.addEventListener("click", () => {
      galleryButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.getAttribute("data-gallery");
      renderGalleryItems(category);
    });
  });
}

/* ---------------- LIGHTBOX ---------------- */
function attachLightboxEvents() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const galleryImages = document.querySelectorAll(".gallery-item img");

  galleryImages.forEach(img => {
    img.addEventListener("click", () => {
      if (lightbox && lightboxImg) {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || "Preview";
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.onclick = () => {
      if (lightbox) {
        lightbox.style.display = "none";
      }
    };
  }

  if (lightbox) {
    lightbox.onclick = (e) => {
      if (e.target === lightbox) {
        lightbox.style.display = "none";
      }
    };
  }
}

/* ---------------- BOOKING FORM ---------------- */
const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");
const bookingSubmitBtn = document.getElementById("bookingSubmitBtn");

if (bookingForm) {
  bookingForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const bookingData = {
      fullName: document.getElementById("fullName").value.trim(),
      phoneNumber: document.getElementById("phoneNumber").value.trim(),
      email: (document.getElementById("email") ? document.getElementById("email").value.trim() : ""),
      bookingDate: document.getElementById("bookingDate").value,
      bookingTime: document.getElementById("bookingTime").value,
      guestCount: Number(document.getElementById("guestCount").value),
      occasion: document.getElementById("occasion").value,
      specialRequest: document.getElementById("specialRequest").value.trim()
    };

    if (
      !bookingData.fullName ||
      !bookingData.phoneNumber ||
      !bookingData.bookingDate ||
      !bookingData.bookingTime ||
      !bookingData.guestCount
    ) {
      if (bookingMessage) {
        bookingMessage.textContent = "Please fill all required booking fields.";
        bookingMessage.style.color = "red";
      }
      showToast("Please fill all booking fields", "error");
      return;
    }

    try {
      if (bookingSubmitBtn) bookingSubmitBtn.disabled = true;

      if (bookingMessage) {
        bookingMessage.textContent = "Submitting booking...";
        bookingMessage.style.color = "#d4af37";
      }

      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(bookingData)
      });

      const resultText = await response.text();

      if (!response.ok) {
        throw new Error(resultText || "Booking failed");
      }

      if (bookingMessage) {
        bookingMessage.textContent = "Table booked successfully!";
        bookingMessage.style.color = "green";
      }

      showToast("Table booked successfully!", "success");
      alert("Table booked successfully! will Get Back to you");
      bookingForm.reset();
    } catch (error) {
      console.error("Booking error:", error);

      if (bookingMessage) {
        bookingMessage.textContent =
          error.message || "Unable to submit booking right now. Please try again later.";
        bookingMessage.style.color = "red";
      }

      showToast("Booking failed. Please try again.", "error");
      alert("Booking failed!");
    } finally {
      if (bookingSubmitBtn) bookingSubmitBtn.disabled = false;
    }
  });
}

/* ---------------- AUTO REFRESH ---------------- */
function startLiveUpdates() {
  setInterval(async () => {
    await loadMenu();
    await loadGallery();
  setupBarFilters();
  await loadBar();
  await loadReviews();
  }, 5000);
}

/* ---------------- PAGE LOAD ---------------- */
window.addEventListener("DOMContentLoaded", async () => {
  setupMenuFilters();
  setupGalleryFilters();

  await loadMenu();
  await loadGallery();
  setupBarFilters();
  await loadBar();
  await loadReviews();

  startLiveUpdates();
  
  initScrollAnimations();
});

/* ---------------- SCROLL ANIMATIONS ---------------- */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-up-active");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Select elements to animate
  const animatableElements = document.querySelectorAll(
    ".highlight-card, .service-card, .about-text, .about-card, .choose-card, .review-card, .menu-card, .gallery-item, .contact-info-card, .booking-form-card, .section-header"
  );

  animatableElements.forEach(el => {
    el.classList.add("fade-up-init");
    observer.observe(el);
  });
}
/* ---------------- BAR ---------------- */
async function loadBar() {
  try {
    const res = await fetch(`${API_BASE_URL}/menu`); // Assume bar items are menu items with specific categories
    if (!res.ok) throw new Error("Failed to load bar");
    const data = await res.json();
    const barCategories = ["cocktails", "wines", "spirits"];
    // Filter to only bar categories
    const allBarItems = data.filter(i => barCategories.includes(String(i.category || "").toLowerCase()));
    
    // Attach to window so we can filter locally
    window.allBarItems = allBarItems;
    renderBarItems("all");
  } catch (err) {
    console.error(err);
  }
}

function renderBarItems(category = "all") {
  const barGrid = document.getElementById("barGrid");
  if (!barGrid) return;
  barGrid.innerHTML = "";
  
  let items = window.allBarItems || [];
  if (category !== "all") {
    items = items.filter(i => String(i.category || "").toLowerCase() === category.toLowerCase());
  }
  
  if (!items.length) {
    barGrid.innerHTML = '<p style="color:#ccc;">No drinks available</p>';
    return;
  }
  
  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "menu-card fade-up-init fade-up-active";
    
    const imageUrl = item.imagePath ? `http://localhost:8080${item.imagePath}` : '';
    card.innerHTML = `
      ${imageUrl ? `<div class="menu-image-container"><img src="${imageUrl}" alt="${item.name}" class="menu-card-image"></div>` : ''}
      <div class="menu-card-content">
        <span class="menu-badge">${item.badge || item.category}</span>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-bottom">
          <span class="menu-price">₹${item.price}</span>
          <button class="small-btn order-btn" onclick="orderItem('${item.name.replace(/'/g, "\\'")}')">Order</button>
        </div>
      </div>
    `;

    barGrid.appendChild(card);
  });
}

function setupBarFilters() {
  const filterButtons = document.querySelectorAll(".bar-filter-btn");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      renderBarItems(button.getAttribute("data-category"));
    });
  });
}

/* ---------------- REVIEWS ---------------- */
async function loadReviews() {
  try {
    const res = await fetch(`${API_BASE_URL}/reviews/approved`);
    if (res.ok) {
      const reviews = await res.json();
      const grid = document.getElementById("reviewsGrid");
      if (grid) {
        grid.innerHTML = "";
        reviews.forEach(rev => {
          const card = document.createElement("div");
          card.className = "review-card fade-up-init fade-up-active";
          card.innerHTML = `
            <div class="review-top">
              <h3>${rev.customerName}</h3>
              <span style="color:#c9a063;">${"★".repeat(rev.rating)}</span>
            </div>
            <p class="review-text">"${rev.comment}"</p>
          `;
          grid.appendChild(card);
        });
      }
    }
  } catch (err) {
    console.error("Failed to load reviews", err);
  }
}

const reviewForm = document.getElementById("reviewForm");
if (reviewForm) {
  reviewForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      customerName: document.getElementById("reviewName").value,
      rating: parseInt(document.getElementById("reviewRating").value),
      comment: document.getElementById("reviewComment").value
    };
    try {
      const res = await fetch(`${API_BASE_URL}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        showToast("Review submitted successfully. It will appear after approval.", "success");
        reviewForm.reset();
      } else {
        showToast("Failed to submit review", "error");
      }
    } catch (err) {
      showToast("Error submitting review", "error");
    }
  });
}

window.orderItem = function(itemName) {
    showToast(itemName + " added to your order!", "success");
};


/* Star Rating Logic */
const starRating = document.getElementById('starRating');
const ratingInput = document.getElementById('reviewRating');

if (starRating && ratingInput) {
  const stars = Array.from(starRating.children);
  
  function updateStars(value) {
    stars.forEach(star => {
      if (parseInt(star.dataset.value) <= value) {
        star.classList.add('active');
      } else {
        star.classList.remove('active');
      }
    });
  }

  stars.forEach(star => {
    star.addEventListener('click', (e) => {
      const val = parseInt(e.target.dataset.value);
      ratingInput.value = val;
      updateStars(val);
    });
    
    star.addEventListener('mouseover', (e) => {
      const val = parseInt(e.target.dataset.value);
      stars.forEach(s => {
        if (parseInt(s.dataset.value) <= val) s.classList.add('hover');
        else s.classList.remove('hover');
      });
    });
    
    star.addEventListener('mouseout', () => {
      stars.forEach(s => s.classList.remove('hover'));
    });
  });
}


/* ========================================= */
/*       HERO CAROUSEL LOGIC                 */
/* ========================================= */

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
              carouselSlidesContainer.innerHTML = `<div class="carousel-slide active">
                  <img src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1920&q=80" alt="Placeholder">
                  <div class="carousel-overlay"></div>
                  <div class="slide-content">
                    <span class="slide-tag">Welcome</span>
                    <h2>Add Banners in Admin</h2>
                    <p>Log into the admin panel to upload your first dynamic banner.</p>
                  </div>
                </div>`;
              carouselIndicatorsContainer.innerHTML = `<div class="indicator active"><div class="progress"></div></div>`;
              return;
          }

          // Build Slides HTML
          let slidesHTML = '';
          let indicatorsHTML = '';
          
          banners.forEach((banner, index) => {
              const activeClass = index === 0 ? 'active' : '';
              slidesHTML += `
                <div class="carousel-slide ${activeClass}">
                  <img src="${banner.imagePath}" alt="${banner.title}">
                  <div class="carousel-overlay"></div>
                  <div class="slide-content">
                    <span class="slide-tag">${banner.tag}</span>
                    <h2>${banner.title}</h2>
                    <p>${banner.description}</p>
                  </div>
                </div>
              `;
              
              indicatorsHTML += `<div class="indicator ${activeClass}"><div class="progress"></div></div>`;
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

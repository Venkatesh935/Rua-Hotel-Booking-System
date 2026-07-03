const fs = require('fs');
const path = require('path');

const scriptPath = path.join(__dirname, 'script.js');
let js = fs.readFileSync(scriptPath, 'utf8');

// 1. Booking Email
js = js.replace(
  /phoneNumber: document\.getElementById\("phoneNumber"\)\.value\.trim\(\),/,
  `phoneNumber: document.getElementById("phoneNumber").value.trim(),\n      email: (document.getElementById("email") ? document.getElementById("email").value.trim() : ""),`
);

// 2. Bar Logic
if (!js.includes('loadBar')) {
  js += `
/* ---------------- BAR ---------------- */
async function loadBar() {
  try {
    const res = await fetch(\`\${API_BASE_URL}/menu\`); // Assume bar items are menu items with specific categories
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
    card.innerHTML = \`
      <div class="menu-card-content">
        <span class="menu-badge">\${item.badge || item.category}</span>
        <h3>\${item.name}</h3>
        <p>\${item.description}</p>
        <div class="menu-bottom">
          <span class="menu-price">₹\${item.price}</span>
        </div>
      </div>
    \`;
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
`;
}

// 3. Reviews Logic
if (!js.includes('loadReviews')) {
  js += `
/* ---------------- REVIEWS ---------------- */
async function loadReviews() {
  try {
    const res = await fetch(\`\${API_BASE_URL}/reviews/approved\`);
    if (res.ok) {
      const reviews = await res.json();
      const grid = document.getElementById("reviewsGrid");
      if (grid) {
        grid.innerHTML = "";
        reviews.forEach(rev => {
          const card = document.createElement("div");
          card.className = "review-card fade-up-init fade-up-active";
          card.innerHTML = \`
            <div class="review-top">
              <h3>\${rev.customerName}</h3>
              <span style="color:#c9a063;">\${"★".repeat(rev.rating)}</span>
            </div>
            <p class="review-text">"\${rev.comment}"</p>
          \`;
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
      const res = await fetch(\`\${API_BASE_URL}/reviews\`, {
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
`;
}

// Add loadBar and loadReviews to window.addEventListener
js = js.replace(
  /await loadGallery\(\);/g,
  `await loadGallery();\n  setupBarFilters();\n  await loadBar();\n  await loadReviews();`
);

fs.writeFileSync(scriptPath, js);
console.log('script.js updated successfully.');

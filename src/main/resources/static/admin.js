const API_BASE_URL = "http://localhost:8080/api";

let previousBookingIds = new Set();
let editingMenuId = null;
let editingGalleryId = null;
let allMenuItems = [];

const $ = (id) => document.getElementById(id);

const bookingTableBody = $("bookingTableBody");
const logoutBtn = $("logoutBtn");

const menuItemsEl = $("menuItems");
const totalBookingsEl = $("totalBookings");
const todayBookingsEl = $("todayBookings");
const galleryCountEl = $("galleryCount");


const menuForm = $("menuForm");
const barForm = $("barForm");
const barMessage = $("barMessage");
const barAdminList = $("barAdminList");
const barSubmitBtn = $("barSubmitBtn");
const barSearchInput = $("barSearchInput");
const barFilterCategory = $("barFilterCategory");
let editingBarId = null;

const menuMessage = $("menuMessage");
const menuAdminList = $("menuAdminList");
const menuSubmitBtn = $("menuSubmitBtn");
const menuSearchInput = $("menuSearchInput");
const menuFilterCategory = $("menuFilterCategory");

const galleryForm = $("galleryForm");
const galleryMessage = $("galleryMessage");
const galleryAdminList = $("galleryAdminList");
const gallerySubmitBtn = $("gallerySubmitBtn");
const galleryCancelBtn = $("galleryCancelBtn");

function setMessage(element, message, type = "info") {
  if (!element) return;
  element.textContent = message;
  element.style.color = type === "error" ? "#ff8da1" : "#d4af37";
}

function showToast(message, type = "info") {
  let container = $("toastContainer");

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

  setTimeout(() => toast.classList.add("show"), 50);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}

function animateCounter(element, newValue) {
  if (!element) return;

  const start = Number(element.textContent) || 0;
  const end = Number(newValue) || 0;
  const duration = 800;
  let startTime = null;

  function update(currentTime) {
    if (!startTime) startTime = currentTime;

    const progress = Math.min((currentTime - startTime) / duration, 1);
    const value = Math.floor(start + (end - start) * progress);
    element.textContent = value;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = end;
    }
  }

  requestAnimationFrame(update);
}

function escapeJs(value) {
  return String(value || "")
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'");
}

function showNewBookingNotification(booking) {
  const popup = document.createElement("div");
  popup.className = "booking-popup";

  popup.innerHTML = `
    <strong>New Booking!</strong><br>
    ${booking.fullName || "Guest"} (${booking.guestCount || 0} guests)
  `;

  document.body.appendChild(popup);
  setTimeout(() => popup.classList.add("show"), 100);

  setTimeout(() => {
    popup.classList.remove("show");
    setTimeout(() => popup.remove(), 500);
  }, 4000);
}

async function checkAdminLogin() {
  try {
    const response = await fetch(`${API_BASE_URL}/admin/session`, {
      method: "GET",
      credentials: "include"
    });

    const result = await response.json();

    if (!result.authenticated) {
      localStorage.removeItem("admin");
      window.location.href = "admin-login.html";
    }
  } catch (error) {
    console.error("Session check error:", error);
    window.location.href = "admin-login.html";
  }
}

async function loadDashboardData() {
  await Promise.all([
    loadBookings(),
    loadMenuItems(),
    loadGalleryItems()
  ]);
}

/* BOOKINGS */
async function loadBookings() {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings`);
    if (!response.ok) throw new Error("Failed to load bookings");

    const bookings = await response.json();
    const currentIds = new Set(bookings.map((b) => b.id));

    if (previousBookingIds.size > 0) {
      bookings.forEach((b) => {
        if (!previousBookingIds.has(b.id)) {
          showNewBookingNotification(b);
          showToast(`New booking from ${b.fullName || "Guest"}`, "info");
        }
      });
    }

    previousBookingIds = currentIds;

    if (bookingTableBody) {
      bookingTableBody.innerHTML = "";

      if (!bookings.length) {
        bookingTableBody.innerHTML = `
          <tr>
            <td colspan="8" style="text-align:center; color:#ccc;">No bookings found</td>
          </tr>
        `;
      } else {
        bookings.forEach((booking) => {
          const status = booking.status || "PENDING";
          const statusClass = status.toLowerCase();

          const row = document.createElement("tr");
          row.innerHTML = `
            <td>${booking.fullName || ""}</td>
            <td>${booking.phoneNumber || ""}</td>
            <td>${booking.bookingDate || ""}</td>
            <td>${booking.bookingTime || ""}</td>
            <td>${booking.guestCount || ""}</td>
            <td>${booking.occasion || ""}</td>
            <td><span class="status ${statusClass}">${status}</span></td>
            <td>
              <div class="action-buttons">
                <button class="small-btn confirm-btn" onclick="updateBookingStatus(${booking.id}, 'CONFIRMED')">Confirm</button>
                <button class="small-btn cancel-btn" onclick="updateBookingStatus(${booking.id}, 'CANCELLED')">Cancel</button>
                <button class="small-btn delete-btn" onclick="deleteBooking(${booking.id})">Delete</button>
              </div>
            </td>
          `;
          bookingTableBody.appendChild(row);
        });
      }
    }

    animateCounter(totalBookingsEl, bookings.length);

    const today = new Date().toISOString().split("T")[0];
    const todayCount = bookings.filter((b) => b.bookingDate === today).length;
    animateCounter(todayBookingsEl, todayCount);
  } catch (error) {
    console.error("Load bookings error:", error);
  }
}

async function updateBookingStatus(id, status) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}/status?status=${status}`, {
      method: "PUT"
    });

    const resultText = await response.text();
    if (!response.ok) throw new Error(resultText || "Failed to update booking status");

    showToast("Booking status updated", "success");
    await loadBookings();
  } catch (error) {
    showToast(error.message || "Failed to update booking status", "error");
  }
}

async function deleteBooking(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
      method: "DELETE"
    });

    const resultText = await response.text();
    if (!response.ok) throw new Error(resultText || "Failed to delete booking");

    showToast("Booking deleted successfully", "success");
    await loadBookings();
  } catch (error) {
    showToast(error.message || "Failed to delete booking", "error");
  }
}

/* MENU */
async function loadMenuItems() {
  try {
    const response = await fetch(`${API_BASE_URL}/menu`);
    if (!response.ok) throw new Error("Failed to load menu");

    allMenuItems = await response.json();
    animateCounter(menuItemsEl, allMenuItems.length);
    applyMenuFilters();
  } catch (error) {
    console.error("Load menu error:", error);
  }
}


function applyBarFilters() {
  const searchText = (barSearchInput?.value || "").toLowerCase().trim();
  const selectedCategory = barFilterCategory?.value || "all";

  const filtered = allMenuItems.filter((item) => {
    const isBarCat = ['cocktails', 'wines', 'spirits'].includes(item.category);
    if (!isBarCat) return false;

    const matchesSearch =
      (item.name || "").toLowerCase().includes(searchText) ||
      (item.badge || "").toLowerCase().includes(searchText) ||
      (item.description || "").toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderBarAdminList(filtered);
}

function renderBarAdminList(menuItems) {
  if (!barAdminList) return;
  barAdminList.innerHTML = "";
  if (!menuItems.length) {
    barAdminList.innerHTML = `<p class="empty-text">No bar items found</p>`;
    return;
  }
  menuItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "manage-card";
    const imageUrl = item.imagePath ? `http://localhost:8080${item.imagePath}` : "";
    card.innerHTML = `
      ${imageUrl ? `<img src="${imageUrl}" class="gallery-thumb" alt="${escapeJs(item.name)}">` : ""}
      <h4>${item.name || ""}</h4>
      <p><strong>Category:</strong> ${item.category || ""}</p>
      <p><strong>Price:</strong> ₹${item.price || 0}</p>
      <p><strong>Badge:</strong> ${item.badge || ""}</p>
      <p>${item.description || ""}</p>
      <div class="action-buttons">
        <button class="small-btn confirm-btn" onclick="editBarItem(${item.id}, '${escapeJs(item.name)}', '${escapeJs(item.category)}', '${item.price}', '${escapeJs(item.badge)}', '${escapeJs(item.description)}')">Edit</button>
        <button class="small-btn delete-btn" onclick="deleteMenuItem(${item.id})">Delete</button>
      </div>
    `;
    barAdminList.appendChild(card);
  });
}

function editBarItem(id, name, category, price, badge, description) {
  editingBarId = id;
  $("barName").value = name;
  $("barCategory").value = category;
  $("barPrice").value = price;
  $("barBadge").value = badge;
  $("barDescription").value = description;
  if ($("barImage")) $("barImage").value = "";
  if (barSubmitBtn) barSubmitBtn.textContent = "Update Bar Item";
  setMessage(barMessage, "Editing bar item...");
  showToast("Editing bar item", "info");
}

if (barForm) {
  barForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("barName")?.value.trim();
    const category = $("barCategory")?.value;
    const price = $("barPrice")?.value;
    const badge = $("barBadge")?.value.trim();
    const description = $("barDescription")?.value.trim();
    const imageFile = $("barImage")?.files[0];

    if (!name || !category || !price || !description) {
      setMessage(barMessage, "Please fill all bar fields.", "error");
      showToast("Please fill all bar fields", "error");
      return;
    }
    const formData = new FormData();
    formData.append("name", name);
    formData.append("category", category);
    formData.append("price", price);
    formData.append("badge", badge);
    formData.append("description", description);
    if (imageFile) formData.append("image", imageFile);

    try {
      const url = editingBarId ? `${API_BASE_URL}/menu/${editingBarId}/upload` : `${API_BASE_URL}/menu/upload`;
      const response = await fetch(url, { method: editingBarId ? "PUT" : "POST", body: formData });
      if (!response.ok) throw new Error("Failed to save bar item");
      
      const msg = editingBarId ? "Bar item updated!" : "Bar item added!";
      setMessage(barMessage, msg);
      showToast(msg, "success");
      
      barForm.reset();
      editingBarId = null;
      if (barSubmitBtn) barSubmitBtn.textContent = "Add Bar Item";
      
      await loadMenuItems();
    } catch (error) {
      setMessage(barMessage, "Failed to save bar item", "error");
      showToast("Failed to save bar item", "error");
    }
  });
}

if (barSearchInput) barSearchInput.addEventListener("input", applyBarFilters);
if (barFilterCategory) barFilterCategory.addEventListener("change", applyBarFilters);

function applyMenuFilters() {
  const searchText = (menuSearchInput?.value || "").toLowerCase().trim();
  const selectedCategory = menuFilterCategory?.value || "all";

  const filtered = allMenuItems.filter((item) => {
    const matchesSearch =
      (item.name || "").toLowerCase().includes(searchText) ||
      (item.badge || "").toLowerCase().includes(searchText) ||
      (item.description || "").toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderMenuAdminList(filtered);
}

function renderMenuAdminList(menuItems) {
  if (!menuAdminList) return;

  menuAdminList.innerHTML = "";

  if (!menuItems.length) {
    menuAdminList.innerHTML = `<p class="empty-text">No menu items found</p>`;
    return;
  }

  menuItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "manage-card";

    const imageUrl = item.imagePath
      ? `http://localhost:8080${item.imagePath}`
      : "";

    card.innerHTML = `
      ${imageUrl ? `<img src="${imageUrl}" class="gallery-thumb" alt="${item.name || ""}">` : ""}
      <h4>${item.name || ""}</h4>
      <p><strong>Category:</strong> ${item.category || ""}</p>
      <p><strong>Price:</strong> ₹${item.price || 0}</p>
      <p><strong>Badge:</strong> ${item.badge || ""}</p>
      <p>${item.description || ""}</p>
      <div class="action-buttons">
        <button class="small-btn confirm-btn" onclick="editMenuItem(${item.id}, '${escapeJs(item.name)}', '${escapeJs(item.category)}', '${item.price}', '${escapeJs(item.badge)}', '${escapeJs(item.description)}')">Edit</button>
        <button class="small-btn delete-btn" onclick="deleteMenuItem(${item.id})">Delete</button>
      </div>
    `;

    menuAdminList.appendChild(card);
  });
}

function editMenuItem(id, name, category, price, badge, description) {
  editingMenuId = id;

  $("itemName").value = name;
  $("itemCategory").value = category;
  $("itemPrice").value = price;
  $("itemBadge").value = badge;
  $("itemDescription").value = description;

  if ($("menuImage")) $("menuImage").value = "";
  if (menuSubmitBtn) menuSubmitBtn.textContent = "Update Menu Item";

  setMessage(menuMessage, "Editing menu item...");
  showToast("Editing menu item", "info");
}

async function deleteMenuItem(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/menu/${id}`, {
      method: "DELETE"
    });

    const resultText = await response.text();
    if (!response.ok) throw new Error(resultText || "Failed to delete menu item");

    showToast("Menu item deleted successfully", "success");
    await loadMenuItems();
  } catch (error) {
    showToast(error.message || "Failed to delete menu item", "error");
  }
}

if (menuForm) {
  menuForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = $("itemName")?.value.trim();
    const category = $("itemCategory")?.value;
    const price = $("itemPrice")?.value;
    const badge = $("itemBadge")?.value.trim();
    const description = $("itemDescription")?.value.trim();
    const imageFile = $("menuImage")?.files[0];

    if (!name || !category || !price || !badge || !description) {
      setMessage(menuMessage, "Please fill all menu fields.", "error");
      showToast("Please fill all menu fields", "error");
      return;
    }

    if (!imageFile && editingMenuId === null) {
      setMessage(menuMessage, "Please select menu image.", "error");
      showToast("Please select menu image", "error");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("category", category);
    formData.append("price", price);
    formData.append("badge", badge);
    formData.append("description", description);

    if (imageFile) {
      formData.append("image", imageFile);
    }

    try {
      const url = editingMenuId
        ? `${API_BASE_URL}/menu/${editingMenuId}/upload`
        : `${API_BASE_URL}/menu/upload`;

      const response = await fetch(url, {
        method: editingMenuId ? "PUT" : "POST",
        body: formData
      });

      const resultText = await response.text();
      if (!response.ok) throw new Error(resultText || "Failed to save menu item");

      const msg = editingMenuId ? "Menu item updated successfully!" : "Menu item added successfully!";
      setMessage(menuMessage, msg);
      showToast(msg, "success");

      menuForm.reset();
      editingMenuId = null;
      if (menuSubmitBtn) menuSubmitBtn.textContent = "Add Menu Item";

      await loadMenuItems();
    } catch (error) {
      setMessage(menuMessage, error.message || "Failed to save menu item", "error");
      showToast(error.message || "Failed to save menu item", "error");
    }
  });
}

/* GALLERY */
async function loadGalleryItems() {
  try {
    const response = await fetch(`${API_BASE_URL}/gallery`);
    if (!response.ok) throw new Error("Failed to load gallery");

    const galleryItems = await response.json();
    animateCounter(galleryCountEl, galleryItems.length);
    renderGalleryAdminList(galleryItems);
  } catch (error) {
    console.error("Load gallery error:", error);
  }
}

function renderGalleryAdminList(galleryItems) {
  if (!galleryAdminList) return;

  galleryAdminList.innerHTML = "";

  if (!galleryItems.length) {
    galleryAdminList.innerHTML = `<p class="empty-text">No gallery items found</p>`;
    return;
  }

  galleryItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "gallery-card";

    card.innerHTML = `
      <img src="http://localhost:8080${item.imagePath}" alt="${item.title || ""}" class="gallery-thumb">
      <h4>${item.title || ""}</h4>
      <p>${item.category || ""}</p>
      <div class="action-buttons">
        <button class="small-btn confirm-btn" onclick="editGalleryItem(${item.id}, '${escapeJs(item.title)}', '${escapeJs(item.category)}')">Edit</button>
        <button class="small-btn delete-btn" onclick="deleteGalleryItem(${item.id})">Delete</button>
      </div>
    `;

    galleryAdminList.appendChild(card);
  });
}

function editGalleryItem(id, title, category) {
  editingGalleryId = id;

  $("galleryTitle").value = title;
  $("imageCategory").value = category;
  $("galleryImage").value = "";

  if (gallerySubmitBtn) gallerySubmitBtn.textContent = "Update Image";

  setMessage(galleryMessage, "Editing gallery item...");
  showToast("Editing gallery item", "info");
}

function resetGalleryForm() {
  editingGalleryId = null;

  if (galleryForm) galleryForm.reset();
  if (gallerySubmitBtn) gallerySubmitBtn.textContent = "Add Gallery Item";

  setMessage(galleryMessage, "");
}

async function deleteGalleryItem(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/gallery/${id}`, {
      method: "DELETE"
    });

    const resultText = await response.text();
    if (!response.ok) throw new Error(resultText || "Failed to delete gallery item");

    showToast("Gallery item deleted successfully", "success");

    if (editingGalleryId === id) resetGalleryForm();

    await loadGalleryItems();
  } catch (error) {
    showToast(error.message || "Failed to delete gallery item", "error");
  }
}

if (galleryForm) {
  galleryForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = $("galleryTitle")?.value.trim();
    const category = $("imageCategory")?.value;
    const imageFile = $("galleryImage")?.files[0];

    if (!title || !category) {
      setMessage(galleryMessage, "Please fill all gallery fields.", "error");
      showToast("Please fill all gallery fields", "error");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);

    if (imageFile) {
      formData.append("image", imageFile);
    }

    try {
      let response;

      if (editingGalleryId !== null) {
        response = await fetch(`${API_BASE_URL}/gallery/${editingGalleryId}`, {
          method: "PUT",
          body: formData
        });
      } else {
        if (!imageFile) {
          setMessage(galleryMessage, "Please select an image.", "error");
          showToast("Please select an image", "error");
          return;
        }

        response = await fetch(`${API_BASE_URL}/gallery/upload`, {
          method: "POST",
          body: formData
        });
      }

      const resultText = await response.text();
      if (!response.ok) throw new Error(resultText || "Failed to save gallery item");

      const msg = editingGalleryId !== null
        ? "Gallery item updated successfully!"
        : "Gallery item uploaded successfully!";

      setMessage(galleryMessage, msg);
      showToast(msg, "success");

      resetGalleryForm();
      await loadGalleryItems();
    } catch (error) {
      setMessage(galleryMessage, error.message || "Failed to save gallery item", "error");
      showToast(error.message || "Failed to save gallery item", "error");
    }
  });
}

if (galleryCancelBtn) {
  galleryCancelBtn.addEventListener("click", () => {
    resetGalleryForm();
    showToast("Gallery edit cancelled", "info");
  });
}

/* REFRESH + LOGOUT */
function startAutoRefresh() {
  setInterval(async () => {
    await loadDashboardData();

    const status = $("refreshStatus");
    if (status) {
      status.textContent = "Last updated: " + new Date().toLocaleTimeString();
    }
  }, 5000);
}

if (menuSearchInput) menuSearchInput.addEventListener("input", applyMenuFilters);
if (menuFilterCategory) menuFilterCategory.addEventListener("change", applyMenuFilters);

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await fetch(`${API_BASE_URL}/admin/logout`, {
        method: "POST",
        credentials: "include"
      });
    } finally {
      localStorage.removeItem("admin");
      window.location.href = "admin-login.html";
    }
  });
}

window.updateBookingStatus = updateBookingStatus;
window.deleteBooking = deleteBooking;
window.editMenuItem = editMenuItem;
window.deleteMenuItem = deleteMenuItem;
window.editGalleryItem = editGalleryItem;
window.deleteGalleryItem = deleteGalleryItem;

window.addEventListener("DOMContentLoaded", async () => {
  await checkAdminLogin();
  await loadDashboardData();
  startAutoRefresh();
});
/* ---------------- REVIEWS ---------------- */
async function loadAdminReviews() {
  try {
    const res = await fetch(`${API_BASE_URL}/reviews`);
    if (!res.ok) throw new Error("Failed to load reviews");
    const reviews = await res.json();
    
    const countEl = document.getElementById("reviewCount");
    if(countEl) countEl.innerText = reviews.length;
    
    const tbody = document.getElementById("reviewTableBody");
    if (!tbody) return;
    tbody.innerHTML = "";
    
    reviews.forEach(rev => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${rev.customerName}</td>
        <td>${"★".repeat(rev.rating)}</td>
        <td>${rev.comment}</td>
        <td><span class="status ${rev.status.toLowerCase()}">${rev.status}</span></td>
        <td class="action-buttons">
          ${rev.status === "PENDING" ? `<button class="small-btn confirm-btn" onclick="updateReviewStatus(${rev.id}, 'APPROVED')">Approve</button>` : ''}
          <button class="small-btn delete-btn" onclick="deleteReview(${rev.id})">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
  }
}

window.updateReviewStatus = async function(id, status) {
  try {
    const res = await fetch(`${API_BASE_URL}/reviews/${id}/status?status=${status}`, { method: "PUT" });
    if(res.ok) {
      showToast("Review " + status.toLowerCase(), "success");
      loadAdminReviews();
    }
  } catch (err) {
    showToast("Error updating review", "error");
  }
};

window.deleteReview = async function(id) {
  if(!confirm("Are you sure you want to delete this review?")) return;
  try {
    const res = await fetch(`${API_BASE_URL}/reviews/${id}`, { method: "DELETE" });
    if(res.ok) {
      showToast("Review deleted", "success");
      loadAdminReviews();
    }
  } catch (err) {
    showToast("Error deleting review", "error");
  }
};


// ==========================
// BANNER MANAGEMENT
// ==========================
function fetchBanners() {
    fetch('/api/banner')
        .then(res => res.json())
        .then(banners => {
            const tbody = document.getElementById('bannersTableBody');
            if (!tbody) return;
            tbody.innerHTML = '';
            
            banners.forEach(banner => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><img src="${banner.imagePath}" width="100" style="border-radius:4px;"></td>
                    <td>${banner.title}</td>
                    <td><span style="background: #c9a063; padding: 2px 8px; border-radius: 4px; color: black; font-size: 0.8rem;">${banner.tag}</span></td>
                    <td><button class="btn btn-danger" onclick="deleteBanner(${banner.id})">Delete</button></td>
                `;
                tbody.appendChild(tr);
            });
        })
        .catch(err => console.error("Error fetching banners:", err));
}

const bannerForm = document.getElementById('bannerForm');
if (bannerForm) {
    bannerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('tag', document.getElementById('bannerTag').value);
        formData.append('title', document.getElementById('bannerTitle').value);
        formData.append('description', document.getElementById('bannerDescription').value);
        formData.append('image', document.getElementById('bannerImage').files[0]);
        
        fetch('/api/banner/upload', {
            method: 'POST',
            body: formData
        })
        .then(res => {
            if(res.ok) {
                alert('Banner uploaded successfully!');
                bannerForm.reset();
                fetchBanners();
            } else {
                alert('Failed to upload banner');
            }
        });
    });
}

function deleteBanner(id) {
    if(confirm('Are you sure you want to delete this banner?')) {
        fetch('/api/banner/' + id, { method: 'DELETE' })
            .then(res => {
                if(res.ok) {
                    fetchBanners();
                } else {
                    alert('Failed to delete banner');
                }
            });
    }
}

// Add fetchBanners() to initialization

const API_BASE_URL = "http://localhost:8080/api";

const adminLoginForm = document.getElementById("adminLoginForm");
const loginMessage = document.getElementById("loginMessage");

if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.getElementById("adminUsername").value.trim();
    const password = document.getElementById("adminPassword").value.trim();

    try {
      const response = await fetch(`${API_BASE_URL}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ username, password })
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem("admin", result.username);
        window.location.href = "admin.html";
      } else {
        loginMessage.textContent = result.message;
      }
    } catch (error) {
      console.error("Login error:", error);
      loginMessage.textContent = "Login failed. Please try again.";
    }
  });
}
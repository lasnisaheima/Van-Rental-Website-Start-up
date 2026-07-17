// auth.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";

// Firebase config (use your actual project values)
const firebaseConfig = {
  apiKey: "AIzaSyD_vmGyhJa2lN8tcRltixqe0w75JbNObkg",
  authDomain: "vegavanrentals-2025.firebaseapp.com",
  projectId: "vegavanrentals-2025",
  storageBucket: "vegavanrentals-2025.firebasestorage.app",
  messagingSenderId: "677963254557",
  appId: "1:677963254557:web:1ba5e7ced0e22bc50d2ff4"
};

document.addEventListener('DOMContentLoaded', () => {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  const userIcon = document.getElementById("user-icon");
  if (!userIcon) {
    console.error("User icon element with id 'user-icon' not found.");
    return;
  }
  const userIconLi = userIcon.parentElement;
  if (!userIconLi) {
    console.error("Parent element of user icon not found.");
    return;
  }

  // Create or clear existing userMenu div inside userIconLi
  let userMenu = userIconLi.querySelector(".user-menu");
  if (!userMenu) {
    userMenu = document.createElement("div");
    userMenu.className = "user-menu";
    userIconLi.appendChild(userMenu);
  } else {
    userMenu.innerHTML = "";
  }

  userIcon.addEventListener("click", (e) => {
    e.preventDefault(); // prevent anchor default navigation
    userMenu.classList.toggle("show");
  });

  document.addEventListener("click", (e) => {
    if (!userIcon.contains(e.target) && !userMenu.contains(e.target)) {
      userMenu.classList.remove("show");
    }
  });

  onAuthStateChanged(auth, (user) => {
    if (user) {
      userIcon.textContent = "😊";
      userMenu.innerHTML = `
        <p style="margin:0 0 8px 0; font-weight:bold;">${user.email}</p>
        <button id="logoutBtn" style="cursor:pointer;">Logout</button>
      `;
      const logoutBtn = document.getElementById("logoutBtn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", async () => {
          await signOut(auth);
          location.reload();
        });
      }
    } else {
      userIcon.textContent = "👤";
      userMenu.innerHTML = `
        <p style="margin:0 0 8px 0;">Welcome!</p>
        <button id="loginBtn" style="cursor:pointer;">Login</button>
      `;
      const loginBtn = document.getElementById("loginBtn");
      if (loginBtn) {
        loginBtn.addEventListener("click", () => {
          window.location.href = "login.html";
        });
      }
    }
  });
});
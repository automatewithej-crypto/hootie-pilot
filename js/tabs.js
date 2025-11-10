// tabs.js — Handles active sidebar link & mobile tab navigation

document.addEventListener("DOMContentLoaded", () => {
  // Highlight active sidebar link
  const currentPage = window.location.pathname.split("/").pop();
  const sidebarLinks = document.querySelectorAll("aside nav a");

  sidebarLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("bg-blue-100", "text-blue-700");
    } else {
      link.classList.remove("bg-blue-100", "text-blue-700");
      link.classList.add("text-gray-700");
    }
  });

  // Handle mobile select navigation
  const mobileTab = document.getElementById("mobile-tab");
  if (mobileTab) {
    mobileTab.value = currentPage; // set correct default selected
    mobileTab.addEventListener("change", () => {
      window.location.href = mobileTab.value;
    });
  }
});

// Find the button and the menu on the page
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

// Run this every time the button is clicked
menuButton.addEventListener("click", function () {
  // Add the "open" class if missing, remove it if present
  const isOpen = menu.classList.toggle("open");

  // Tell screen readers whether the menu is open
  menuButton.setAttribute("aria-expanded", isOpen);
});

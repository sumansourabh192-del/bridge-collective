 
// Select HTML elements
const menuToggle = document.getElementById("menuToggle");
const menuPanel = document.getElementById("menuPanel");

// Open and close navigation menu
menuToggle.addEventListener("click", function () {

  // Toggle menu visibility
  menuPanel.classList.toggle("active");

  // Check menu status
  const isOpen = menuPanel.classList.contains("active");

  // Update accessibility attributes
  menuToggle.setAttribute("aria-expanded", isOpen);

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );

});

// Close menu when a navigation link is clicked
const menuLinks = menuPanel.querySelectorAll("a");

menuLinks.forEach(function (link) {

  link.addEventListener("click", function () {

    menuPanel.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open navigation menu");

  });

});

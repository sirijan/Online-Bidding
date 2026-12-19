// ================= HOMEPAGE BACKGROUND SLIDESHOW =================

// Select the homepage hero section
const hero = document.getElementById("hero");

// Select all slide indicators
const indicators = document.querySelectorAll(".indicator");

// Background images for the homepage
const backgroundImages = [

    "./cloths.jpg",
    "./cars.jpg",
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1800",
    "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1800"

];

// Store the current image number
let currentImage = 0;


// Change the background image
function changeBackground() {

    hero.style.backgroundImage =
        `url("${backgroundImages[currentImage]}")`;

    // Remove active class from all indicators
    indicators.forEach(function (indicator) {
        indicator.classList.remove("active");
    });

    // Add active class to the current indicator
    indicators[currentImage].classList.add("active");

    // Move to the next image
    currentImage++;

    // Start again when all images are completed
    if (currentImage >= backgroundImages.length) {
        currentImage = 0;
    }

}


// Change background every 3 seconds
setInterval(changeBackground, 3000);


// Display the first background immediately
changeBackground();


// ================= MOBILE NAVIGATION MENU =================

// Select the menu button
const menuBtn = document.getElementById("menuBtn");

// Select the navigation bar
const navbar = document.querySelector(".navbar");

// Open and close the mobile menu
menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("menu-open");

});


// ================= LOGIN / LOGOUT BUTTON =================

const loggedUser = JSON.parse(localStorage.getItem("user") || "null");
const loginBtn = document.querySelector(".login-btn");
const profileBtn = document.querySelector(".profile-btn");

if (loggedUser) {

    // Show Logout instead of Login
    loginBtn.textContent = "Logout";
    loginBtn.href = "#";

    loginBtn.addEventListener("click", function () {
        localStorage.removeItem("user");
        window.location.href = "login.html";
    });

    // Admin gets a link to the admin panel
    if (loggedUser.role === "admin") {
        profileBtn.textContent = "Admin Panel";
        profileBtn.href = "admin.html";
    }

}

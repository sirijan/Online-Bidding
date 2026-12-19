// ================= HOMEPAGE BACKGROUND SLIDESHOW =================

// Select the homepage hero section
const hero = document.getElementById("hero");

// Select all slide indicators
const indicators = document.querySelectorAll(".indicator");

// Background images for the homepage
const backgroundImages = [
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1800&auto=format&fit=crop"
];

// Store the current image number
let currentImage = 0;

// Preload all images so the slideshow does not show missing or blank slides
backgroundImages.forEach(function (imageUrl) {
    const image = new Image();
    image.src = imageUrl;
});

// Change the background image
function changeBackground() {

    hero.style.backgroundImage =
        `url("${backgroundImages[currentImage]}")`;

    hero.style.backgroundRepeat = "no-repeat";
    hero.style.backgroundPosition = "center";
    hero.style.backgroundSize = "cover";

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
        window.location.href = "/Online-Bidding/Final/Login/Register/login.html";
    });

    // Admin gets a link to the admin panel
    if (loggedUser.role === "admin" && profileBtn) {
        profileBtn.textContent = "Admin Panel";
        profileBtn.href = "/Online-Bidding/Final/Admin/admin.html";
    }

}

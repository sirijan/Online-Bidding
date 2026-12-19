/* =====================================
BIDEASY UPCOMING AUCTIONS
Products are added by the admin (admin.html)
===================================== */

const STORAGE_KEY = "bideasyAuctions";

function formatDateTime(timestamp) {
    const date = new Date(timestamp);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    const hours = date.getHours();
    const hour = hours % 12 || 12;
    const minute = String(date.getMinutes()).padStart(2, "0");
    const second = String(date.getSeconds()).padStart(2, "0");
    const period = hours >= 12 ? "PM" : "AM";
    return `${day}/${month}/${year}, ${hour}:${minute}:${second} ${period}`;
}


// =====================================
// 1. LOAD DATA AND CHECK STATUS
// =====================================

function getAuctions() {

    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        return [];
    }

}

// Status is decided by the admin's start and end time
function getStatus(product) {

    const now = Date.now();

    if (product.cancelled) return "cancelled";
    if (now < product.startTime) return "upcoming";
    if (now < product.endTime) return "ongoing";
    return "finished";

}

let products = getAuctions();


// =====================================
// 2. HTML ELEMENTS
// =====================================

const productGrid = document.getElementById("productGrid");
const totalProducts = document.getElementById("totalProducts");
const productCount = document.getElementById("productCount");
const categoryList = document.getElementById("categoryList");
const varietyList = document.getElementById("varietyList");
const searchInput = document.getElementById("searchInput");
const noProducts = document.getElementById("noProducts");
const sectionTitle = document.getElementById("sectionTitle");


// =====================================
// 3. FILTER SETTINGS
// =====================================

let selectedCategory = "All";
let selectedVariety = "All";

// Only upcoming products
function getUpcoming() {

    return products.filter(function (product) {
        return getStatus(product) === "upcoming";
    });

}


// =====================================
// 4. CREATE CATEGORY BUTTONS
// =====================================

function displayCategories() {

    const categories = ["All"];

    getUpcoming().forEach(function (product) {
        if (!categories.includes(product.category)) {
            categories.push(product.category);
        }
    });

    categoryList.innerHTML = "";

    categories.forEach(function (category) {

        const button = document.createElement("button");

        button.className = "category-btn";

        button.textContent =
            category === "All" ? "All Products" : category;

        if (category === selectedCategory) {
            button.classList.add("active");
        }

        button.addEventListener("click", function () {

            selectedCategory = category;
            selectedVariety = "All";
            searchInput.value = "";

            displayCategories();
            displayVarieties();
            displayProducts();

        });

        categoryList.appendChild(button);

    });

}


// =====================================
// 5. CREATE VARIETY BUTTONS
// =====================================

function displayVarieties() {

    varietyList.innerHTML = "";

    const varieties = ["All"];

    if (selectedCategory !== "All") {

        getUpcoming().forEach(function (product) {
            if (
                product.category === selectedCategory &&
                !varieties.includes(product.variety)
            ) {
                varieties.push(product.variety);
            }
        });

    }

    varieties.forEach(function (variety) {

        const button = document.createElement("button");

        button.className = "variety-btn";

        button.textContent =
            variety === "All" ? "All Varieties" : variety;

        if (variety === selectedVariety) {
            button.classList.add("active");
        }

        button.addEventListener("click", function () {

            selectedVariety = variety;

            displayVarieties();
            displayProducts();

        });

        varietyList.appendChild(button);

    });

}


// =====================================
// 6. FORMAT COUNTDOWN
// =====================================

function formatTime(milliseconds) {

    const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return (
        String(days).padStart(2, "0") + "d " +
        String(hours).padStart(2, "0") + "h " +
        String(minutes).padStart(2, "0") + "m " +
        String(seconds).padStart(2, "0") + "s"
    );

}


// =====================================
// 7. DISPLAY UPCOMING PRODUCTS
// =====================================

function displayProducts() {

    // Always read the latest data (admin may have added products)
    products = getAuctions();

    const searchValue = searchInput.value.toLowerCase().trim();

    const upcomingProducts = getUpcoming().filter(function (product) {

        const correctCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const correctVariety =
            selectedVariety === "All" ||
            product.variety === selectedVariety;

        const correctSearch =
            product.name.toLowerCase().includes(searchValue);

        return correctCategory && correctVariety && correctSearch;

    });

    // Update counters
    totalProducts.textContent = getUpcoming().length;

    productCount.textContent =
        "Showing " + upcomingProducts.length + " products";

    sectionTitle.textContent =
        selectedCategory === "All"
            ? "All Upcoming Products"
            : selectedCategory;

    productGrid.innerHTML = "";

    noProducts.style.display =
        upcomingProducts.length === 0 ? "block" : "none";


    // Display each product
    upcomingProducts.forEach(function (product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

<div class="product-image">

<img
src="${product.image}"
alt="${product.name}"
loading="lazy"
onerror="this.onerror=null;this.src='${product.image2 || ""}'"
>

<span class="upcoming-label">
Upcoming
</span>

</div>

<div class="product-details">

<p class="product-category">
${product.category} / ${product.variety}
</p>

<h3>${product.name}</h3>

<p class="product-price">
Starting Bid:
<strong>
₹${product.startPrice.toLocaleString("en-IN")}
</strong>
</p>

<div class="timer-box">

<p class="timer-heading">
Auction starts in
</p>

<div class="countdown" data-start="${product.startTime}">
Loading...
</div>

</div>

<button class="view-btn" data-id="${product.id}">
View Details
</button>

</div>

`;

        productGrid.appendChild(card);

    });


    // Button events
    document.querySelectorAll(".view-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedProduct = products.find(function (product) {
                return product.id === Number(button.dataset.id);
            });

            if (selectedProduct) {
                alert(
                    "Product: " + selectedProduct.name +
                    "\nCategory: " + selectedProduct.category +
                    "\nVariety: " + selectedProduct.variety +
                    "\nStarting Bid: ₹" +
                    selectedProduct.startPrice.toLocaleString("en-IN") +
                    "\nAuction starts: " +
                    formatDateTime(selectedProduct.startTime) +
                    "\nAuction ends: " +
                    formatDateTime(selectedProduct.endTime)
                );
            }

        });

    });

}


// =====================================
// 8. UPDATE EVERY PRODUCT TIMER
// =====================================

function updateTimers() {

    const currentTime = Date.now();
    let startedAny = false;

    document.querySelectorAll(".countdown").forEach(function (timer) {

        const remainingTime = Number(timer.dataset.start) - currentTime;

        if (remainingTime <= 0) {
            startedAny = true;
        } else {
            timer.textContent = formatTime(remainingTime);
        }

    });

    // A product has started, so it is no longer upcoming.
    // Show the list again so it disappears (it now shows in Ongoing).
    if (startedAny) {
        displayCategories();
        displayVarieties();
        displayProducts();
    }

}


// =====================================
// 9. SEARCH PRODUCTS
// =====================================

searchInput.addEventListener("input", function () {

    displayProducts();

});


// =====================================
// 10. UPDATE WHEN ADMIN CHANGES DATA
// =====================================

window.addEventListener("storage", function (event) {

    if (event.key === STORAGE_KEY) {
        displayCategories();
        displayVarieties();
        displayProducts();
    }

});


// =====================================
// 11. LOGIN / LOGOUT BUTTON
// =====================================

const loggedUser = JSON.parse(localStorage.getItem("user") || "null");
const loginBtn = document.querySelector(".login-btn");
const profileBtn = document.querySelector(".profile-btn");

if (loggedUser) {

    loginBtn.textContent = "Logout";
    loginBtn.href = "#";

    loginBtn.addEventListener("click", function () {
        localStorage.removeItem("user");
        window.location.href = "/Online-Bidding/Final/Login/Register/login.html";
    });

    if (loggedUser.role === "admin") {
        profileBtn.textContent = "Admin Panel";
        profileBtn.href = "/Online-Bidding/Final/Admin/admin.html";
    }

}


// =====================================
// 12. START THE PAGE
// =====================================

displayCategories();
displayVarieties();
displayProducts();
updateTimers();

setInterval(updateTimers, 1000);
setInterval(function () {
    displayCategories();
    displayVarieties();
    displayProducts();
}, 5000);

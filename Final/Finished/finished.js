// ==================================
// BIDEASY FINISHED PRODUCTS JS
// Auctions whose end time is over are shown here
// ==================================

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

// HTML ELEMENTS

const bzfSearch = document.getElementById("bzfSearch");
const bzfCategoryFilter = document.getElementById("bzfCategoryFilter");
const bzfProductGrid = document.getElementById("bzfProductGrid");
const bzfNoResults = document.getElementById("bzfNoResults");
const bzfTotalProducts = document.getElementById("bzfTotalProducts");
const bzfMenuBtn = document.getElementById("bzfMenuBtn");
const bzfNavLinks = document.querySelector(".bzf-nav-links");


// GET FINISHED AUCTIONS

function getFinished() {

    let list = [];

    try {
        list = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        list = [];
    }

    // Finished = not cancelled and end time is over
    return list
        .filter(function (item) {
            return !item.cancelled && Date.now() >= item.endTime;
        })
        .sort(function (a, b) {
            return b.endTime - a.endTime;
        });

}


// FILL CATEGORY DROPDOWN FROM THE DATA

function fillCategories() {

    const selected = bzfCategoryFilter.value;
    const categories = [];

    getFinished().forEach(function (item) {
        if (!categories.includes(item.category)) {
            categories.push(item.category);
        }
    });

    bzfCategoryFilter.innerHTML = '<option value="all">All Products</option>';

    categories.forEach(function (category) {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        bzfCategoryFilter.appendChild(option);
    });

    bzfCategoryFilter.value = categories.includes(selected) ? selected : "all";

}


// SHOW PRODUCTS (SEARCH AND FILTER)

function bzfFilterProducts() {

    const searchValue = bzfSearch.value.toLowerCase().trim();
    const selectedCategory = bzfCategoryFilter.value;

    const products = getFinished().filter(function (item) {

        const text = (item.name + " " + item.category + " " + item.variety).toLowerCase();

        const searchMatch = text.includes(searchValue);

        const categoryMatch =
            selectedCategory === "all" ||
            selectedCategory === item.category;

        return searchMatch && categoryMatch;

    });

    bzfProductGrid.innerHTML = "";

    products.forEach(function (item) {

        const card = document.createElement("div");

        card.className = "bzf-product-card";

        // Winner is the highest bidder (if nobody bid, no winner)
        const winnerText = item.highestBidder
            ? "🏆 Winner: " + item.highestBidder
            : "No bids placed";

        card.innerHTML = `

<div class="bzf-image-container">

<img
src="${item.image}"
alt="${item.name}"
onerror="this.onerror=null;this.src='${item.image2 || ""}'"
>

<span class="bzf-finished-label">✓ Finished</span>

</div>

<div class="bzf-product-info">

<span class="bzf-category-tag">${item.category.toUpperCase()}</span>

<h3>${item.name}</h3>

<p class="bzf-product-description">
${item.variety} | Ended: ${formatDateTime(item.endTime)}
</p>

<div class="bzf-price-details">

<div>
<small>Starting Price</small>
<strong>₹${item.startPrice.toLocaleString("en-IN")}</strong>
</div>

<div>
<small>Winning Price</small>
<strong class="bzf-winning-price">₹${item.currentBid.toLocaleString("en-IN")}</strong>
</div>

</div>

<div class="bzf-winner-details">
${winnerText}
</div>

<div class="bzf-product-footer">
<span>Completed Auction</span>
<span class="bzf-status">Finished</span>
</div>

</div>

`;

        bzfProductGrid.appendChild(card);

    });


    // UPDATE PRODUCT COUNT

    bzfTotalProducts.textContent = products.length + " Products";


    // NO PRODUCTS MESSAGE

    if (products.length === 0) {

        bzfNoResults.style.display = "block";
        bzfProductGrid.style.display = "none";

    } else {

        bzfNoResults.style.display = "none";
        bzfProductGrid.style.display = "grid";

    }

}


// SEARCH EVENT

bzfSearch.addEventListener("input", bzfFilterProducts);


// CATEGORY FILTER EVENT

bzfCategoryFilter.addEventListener("change", bzfFilterProducts);


// MOBILE MENU

bzfMenuBtn.addEventListener("click", function () {

    bzfNavLinks.classList.toggle("bzf-show");

});


// CLOSE MENU AFTER CLICK

document.querySelectorAll(".bzf-nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        bzfNavLinks.classList.remove("bzf-show");

    });

});


// START

fillCategories();
bzfFilterProducts();

// Check every 5 seconds for newly finished auctions
setInterval(function () {

    fillCategories();
    bzfFilterProducts();

}, 5000);

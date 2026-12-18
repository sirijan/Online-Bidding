
// ==================================
// BETZONE FINISHED PRODUCTS JS
// ==================================


// HTML ELEMENTS

const bzfSearch = document.getElementById("bzfSearch");

const bzfCategoryFilter = document.getElementById("bzfCategoryFilter");

const bzfProductGrid = document.getElementById("bzfProductGrid");

const bzfNoResults = document.getElementById("bzfNoResults");

const bzfTotalProducts = document.getElementById("bzfTotalProducts");

const bzfMenuBtn = document.getElementById("bzfMenuBtn");

const bzfNavLinks = document.querySelector(".bzf-nav-links");


// PRODUCT SEARCH AND FILTER

function bzfFilterProducts() {

    const searchValue = bzfSearch.value.toLowerCase().trim();

    const selectedCategory = bzfCategoryFilter.value;

    const products = document.querySelectorAll(".bzf-product-card");

    let visibleProducts = 0;


    products.forEach(function(product) {

        const productName = product.innerText.toLowerCase();

        const category = product.dataset.category;

        const searchMatch = productName.includes(searchValue);

        const categoryMatch =
            selectedCategory === "all" ||
            selectedCategory === category;


        if (searchMatch && categoryMatch) {

            product.style.display = "block";

            visibleProducts++;

        } else {

            product.style.display = "none";

        }

    });


    // UPDATE PRODUCT COUNT

    bzfTotalProducts.textContent =
        visibleProducts + " Products";


    // NO PRODUCTS MESSAGE

    if (visibleProducts === 0) {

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

bzfMenuBtn.addEventListener("click", function() {

    bzfNavLinks.classList.toggle("bzf-show");

});


// CLOSE MENU AFTER CLICK

document.querySelectorAll(".bzf-nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        bzfNavLinks.classList.remove("bzf-show");

    });

});


// INITIAL PRODUCT COUNT

bzfFilterProducts();

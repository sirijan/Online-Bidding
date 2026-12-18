
/* =====================================
   BIDORA UPCOMING AUCTIONS
   25 VARIETIES - 50 PRODUCTS
===================================== */

const STORAGE_KEY = "bidoraAuctionProducts";


// =====================================
// 1. PRODUCT DATABASE
// Each variety contains 2 products.
// Duration is in minutes.
// =====================================

const catalog = [

    // VEHICLES - 5 VARIETIES

    {
        category: "Vehicles",
        variety: "Cars",
        products: [
            ["Hyundai Creta", 850000, 10],
            ["Maruti Swift", 350000, 15]
        ],
        image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600"
    },
    {
        category: "Vehicles",
        variety: "Bikes",
        products: [
            ["Royal Enfield Classic 350", 125000, 12],
            ["Yamaha R15", 95000, 18]
        ],
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600"
    },
    {
        category: "Vehicles",
        variety: "Scooters",
        products: [
            ["Honda Activa 6G", 45000, 14],
            ["TVS Jupiter", 42000, 20]
        ],
        image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600"
    },
    {
        category: "Vehicles",
        variety: "SUVs",
        products: [
            ["Tata Nexon", 450000, 16],
            ["Mahindra XUV700", 900000, 22]
        ],
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600"
    },
    {
        category: "Vehicles",
        variety: "Electric Vehicles",
        products: [
            ["Tata Tiago EV", 400000, 24],
            ["MG Comet EV", 350000, 26]
        ],
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600"
    },


    // HOME APPLIANCES - 5 VARIETIES

    {
        category: "Home Appliances",
        variety: "Televisions",
        products: [
            ["Samsung Smart TV", 18000, 11],
            ["LG OLED TV", 35000, 17]
        ],
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600"
    },
    {
        category: "Home Appliances",
        variety: "Refrigerators",
        products: [
            ["Samsung Double Door Fridge", 15000, 13],
            ["LG Smart Refrigerator", 22000, 19]
        ],
        image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=600"
    },
    {
        category: "Home Appliances",
        variety: "Washing Machines",
        products: [
            ["IFB Front Load Washer", 12000, 15],
            ["Whirlpool Washing Machine", 9500, 21]
        ],
        image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600"
    },
    {
        category: "Home Appliances",
        variety: "Fans",
        products: [
            ["Havells Ceiling Fan", 1200, 23],
            ["Orient Table Fan", 900, 25]
        ],
        image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600"
    },
    {
        category: "Home Appliances",
        variety: "Air Conditioners",
        products: [
            ["Voltas Split AC", 18000, 27],
            ["Daikin Inverter AC", 25000, 29]
        ],
        image: "https://images.unsplash.com/photo-1631545806609-3e7c1b2b6b0f?w=600"
    },


    // ELECTRONICS - 5 VARIETIES

    {
        category: "Electronics",
        variety: "Laptops",
        products: [
            ["HP Pavilion Laptop", 25000, 30],
            ["Dell Inspiron Laptop", 28000, 32]
        ],
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },
    {
        category: "Electronics",
        variety: "Mice",
        products: [
            ["Logitech Wireless Mouse", 500, 34],
            ["Razer Gaming Mouse", 1800, 36]
        ],
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"
    },
    {
        category: "Electronics",
        variety: "Keyboards",
        products: [
            ["Mechanical Keyboard", 2000, 38],
            ["Logitech Office Keyboard", 800, 40]
        ],
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
    },
    {
        category: "Electronics",
        variety: "Headphones",
        products: [
            ["Sony Wireless Headphones", 2500, 42],
            ["JBL Gaming Headset", 1800, 44]
        ],
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        category: "Electronics",
        variety: "Cameras",
        products: [
            ["Canon DSLR Camera", 18000, 46],
            ["Sony Mirrorless Camera", 35000, 48]
        ],
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    },


    // MOBILES - 5 VARIETIES

    {
        category: "Mobiles",
        variety: "Smartphones",
        products: [
            ["Apple iPhone", 35000, 50],
            ["Samsung Galaxy S Series", 30000, 52]
        ],
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600"
    },
    {
        category: "Mobiles",
        variety: "Tablets",
        products: [
            ["Apple iPad", 18000, 54],
            ["Samsung Galaxy Tab", 15000, 56]
        ],
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600"
    },
    {
        category: "Mobiles",
        variety: "Smartwatches",
        products: [
            ["Apple Watch", 12000, 58],
            ["Samsung Galaxy Watch", 8500, 60]
        ],
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        category: "Mobiles",
        variety: "Feature Phones",
        products: [
            ["Nokia Keypad Phone", 1200, 62],
            ["Samsung Guru Phone", 900, 64]
        ],
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
    },
    {
        category: "Mobiles",
        variety: "Gaming Phones",
        products: [
            ["ASUS ROG Phone", 22000, 66],
            ["iQOO Gaming Phone", 18000, 68]
        ],
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600"
    },


    // ACCESSORIES - 5 VARIETIES

    {
        category: "Accessories",
        variety: "Watches",
        products: [
            ["Fossil Classic Watch", 3500, 70],
            ["Titan Analog Watch", 2200, 72]
        ],
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600"
    },
    {
        category: "Accessories",
        variety: "Bags",
        products: [
            ["American Tourister Backpack", 1200, 74],
            ["Leather Office Bag", 1800, 76]
        ],
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
        category: "Accessories",
        variety: "Speakers",
        products: [
            ["JBL Bluetooth Speaker", 1800, 78],
            ["Sony Portable Speaker", 2500, 80]
        ],
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        category: "Accessories",
        variety: "Gaming Consoles",
        products: [
            ["PlayStation Console", 18000, 82],
            ["Xbox Gaming Console", 16000, 84]
        ],
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600"
    },
    {
        category: "Accessories",
        variety: "Printers",
        products: [
            ["HP Inkjet Printer", 3500, 86],
            ["Epson EcoTank Printer", 6500, 88]
        ],
        image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=600"
    }

];


// =====================================
// 2. CREATE 50 INDIVIDUAL PRODUCTS
// =====================================

function createProducts() {

    let allProducts = [];

    catalog.forEach(function(item, index) {

        item.products.forEach(function(product, productIndex) {

            allProducts.push({

                id: "BIDORA-" + (index + 1) + "-" + (productIndex + 1),

                name: product[0],

                price: product[1],

                durationMinutes: product[2],

                category: item.category,

                variety: item.variety,

                image: item.image,

                status: "upcoming",

                endAt: Date.now() + product[2] * 60 * 1000

            });

        });

    });

    return allProducts;

}


// =====================================
// 3. LOAD AND SAVE PRODUCT DATA
// =====================================

function loadProducts() {

    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);

            if (Array.isArray(parsedData) && parsedData.length === 50) {
                return parsedData;
            }
        } catch (error) {
            console.error("Could not read saved auctions:", error);
        }
    }

    const newProducts = createProducts();

    saveProducts(newProducts);

    return newProducts;
}


function saveProducts(products) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(products)
    );

}


let products = loadProducts();


// =====================================
// 4. HTML ELEMENTS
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
// 5. FILTER SETTINGS
// =====================================

let selectedCategory = "All";

let selectedVariety = "All";


// =====================================
// 6. CREATE CATEGORY BUTTONS
// =====================================

function displayCategories() {

    const categories = [
        "All",
        "Vehicles",
        "Home Appliances",
        "Electronics",
        "Mobiles",
        "Accessories"
    ];

    categoryList.innerHTML = "";

    categories.forEach(function(category) {

        const button = document.createElement("button");

        button.className = "category-btn";

        button.textContent =
            category === "All" ? "All Products" : category;

        if (category === selectedCategory) {
            button.classList.add("active");
        }

        button.addEventListener("click", function() {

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
// 7. CREATE VARIETY BUTTONS
// =====================================

function displayVarieties() {

    varietyList.innerHTML = "";

    let varieties = ["All"];

    if (selectedCategory !== "All") {

        varieties = [
            "All",
            ...catalog
                .filter(item => item.category === selectedCategory)
                .map(item => item.variety)
        ];

    }

    varieties.forEach(function(variety) {

        const button = document.createElement("button");

        button.className = "variety-btn";

        button.textContent =
            variety === "All" ? "All Varieties" : variety;

        if (variety === selectedVariety) {
            button.classList.add("active");
        }

        button.addEventListener("click", function() {

            selectedVariety = variety;

            displayVarieties();

            displayProducts();

        });

        varietyList.appendChild(button);

    });

}


// =====================================
// 8. FORMAT COUNTDOWN
// =====================================

function formatTime(milliseconds) {

    const totalSeconds = Math.max(
        0,
        Math.floor(milliseconds / 1000)
    );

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
// 9. MOVE EXPIRED PRODUCTS TO ONGOING
// =====================================

function moveExpiredProducts() {

    const currentTime = Date.now();

    let changed = false;

    products.forEach(function(product) {

        if (
            product.status === "upcoming" &&
            currentTime >= product.endAt
        ) {

            product.status = "ongoing";

            product.startedAt = currentTime;

            // Example auction duration after it starts.
            // Change this to your required duration.
            product.ongoingEndAt =
                currentTime + (60 * 60 * 1000);

            changed = true;

        }

    });

    if (changed) {

        saveProducts(products);

        displayProducts();

    }

}


// =====================================
// 10. DISPLAY UPCOMING PRODUCTS
// =====================================

function displayProducts() {

    // Always check expiry before displaying.
    moveExpiredProductsIfNeeded();

    const searchValue =
        searchInput.value.toLowerCase().trim();

    const upcomingProducts = products.filter(function(product) {

        const correctStatus = product.status === "upcoming";

        const correctCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const correctVariety =
            selectedVariety === "All" ||
            product.variety === selectedVariety;

        const correctSearch =
            product.name.toLowerCase().includes(searchValue);

        return (
            correctStatus &&
            correctCategory &&
            correctVariety &&
            correctSearch
        );

    });

    // UPDATE TOTAL COUNTER

    const totalUpcoming = products.filter(function(product) {
        return product.status === "upcoming";
    }).length;

    totalProducts.textContent = totalUpcoming;

    productCount.textContent =
        "Showing " + upcomingProducts.length + " products";

    sectionTitle.textContent =
        selectedCategory === "All"
            ? "All Upcoming Products"
            : selectedCategory;

    productGrid.innerHTML = "";

    noProducts.style.display =
        upcomingProducts.length === 0 ? "block" : "none";


    // DISPLAY EACH PRODUCT

    upcomingProducts.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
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
                        ₹${product.price.toLocaleString("en-IN")}
                    </strong>
                </p>

                <div class="timer-box">

                    <p class="timer-heading">
                        Auction starts in
                    </p>

                    <div class="countdown"
                        data-end="${product.endAt}">
                        Loading...
                    </div>

                </div>

                <button class="view-btn"
                    data-id="${product.id}">
                    View Details
                </button>

            </div>

        `;

        productGrid.appendChild(card);

    });


    // ADD BUTTON EVENTS

    document.querySelectorAll(".view-btn").forEach(function(button) {

        button.addEventListener("click", function() {

            const selectedProduct = products.find(function(product) {
                return product.id === button.dataset.id;
            });

            if (selectedProduct) {
                alert(
                    "Product: " + selectedProduct.name +
                    "\nCategory: " + selectedProduct.category +
                    "\nVariety: " + selectedProduct.variety +
                    "\nStarting Bid: ₹" +
                    selectedProduct.price.toLocaleString("en-IN") +
                    "\nAuction starts: " +
                    new Date(selectedProduct.endAt).toLocaleString()
                );
            }

        });

    });

}


// =====================================
// 11. CHECK EXPIRY WITHOUT RECURSION
// =====================================

function moveExpiredProductsIfNeeded() {

    const currentTime = Date.now();

    let changed = false;

    products.forEach(function(product) {

        if (
            product.status === "upcoming" &&
            currentTime >= product.endAt
        ) {

            product.status = "ongoing";

            product.startedAt = currentTime;

            product.ongoingEndAt =
                currentTime + (60 * 60 * 1000);

            changed = true;

        }

    });

    if (changed) {
        saveProducts(products);
    }

}


// =====================================
// 12. UPDATE EVERY PRODUCT TIMER
// =====================================

function updateTimers() {

    const currentTime = Date.now();

    document.querySelectorAll(".countdown").forEach(function(timer) {

        const endTime = Number(timer.dataset.end);

        const remainingTime = endTime - currentTime;

        if (remainingTime <= 0) {

            timer.textContent = "Starting...";

            timer.classList.add("timer-expired");

        } else {

            timer.textContent = formatTime(remainingTime);

        }

    });

    moveExpiredProducts();

}


// =====================================
// 13. SEARCH PRODUCTS
// =====================================

searchInput.addEventListener("input", function() {

    displayProducts();

});


// =====================================
// 14. CROSS-TAB SYNCHRONIZATION
// =====================================

window.addEventListener("storage", function(event) {

    if (event.key === STORAGE_KEY && event.newValue) {

        products = JSON.parse(event.newValue);

        displayProducts();

    }

});


// =====================================
// 15. START THE PAGE
// =====================================

displayCategories();

displayVarieties();

displayProducts();

updateTimers();


// Update countdown every second

setInterval(function() {

    updateTimers();

}, 1000);

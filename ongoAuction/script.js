
// ======================================
// 1. AUCTION DATA - 10 PRODUCTS
// ======================================

const initialAuctions = [

    {
        id: 1,
        name: "MV Ocean Pioneer",
        type: "Cargo Vessel",
        image: "./images/img1.jpg",
        startingBid: 500000,
        currentBid: 500000,
        duration: 600,
        format: "Open",
        bids: 0
    }, 

    {
        id: 2,
        name: "Atlantic Oil Carrier",
        type: "Oil Tanker",
        image: "./images/img2.jpg",
        startingBid: 1500000,
        currentBid: 1500000,
        duration: 7200,
        format: "Open",
        bids: 0
    },

    {
        id: 3,
        name: "MSC Container Express",
        type: "Container Ship",
        image: "./images/img3.jpg   ",
        startingBid: 800000,
        currentBid: 800000,
        duration: 5400,
        format: "Open",
        bids: 0
    },

    {
        id: 4,
        name: "Pacific Bulk Carrier",
        type: "Bulk Carrier",
        image: "./images/img4.jpg",
        startingBid: 2000000,
        currentBid: 2000000,
        duration: 10800,
        format: "Open",
        bids: 0
    },

    {
        id: 5,
        name: "Blue Horizon",
        type: "Cargo Vessel",
        image: "./images/img5.jpg",
        startingBid: 950000,
        currentBid: 950000,
        duration: 4500,
        format: "Open",
        bids: 0
    },

    {
        id: 6,
        name: "Eastern Star Tanker",
        type: "Oil Tanker",
        image: "./images/img6.jpg",
        startingBid: 1750000,
        currentBid: 1750000,
        duration: 9000,
        format: "Open",
        bids: 0
    },

    {
        id: 7,
        name: "Global Sea Transport",
        type: "Container Ship",
        image: "./images/img7.jpg",
        startingBid: 1200000,
        currentBid: 1200000,
        duration: 1000,
        format: "Open",
        bids: 0
    },

    {
        id: 8,
        name: "Royal Maritime",
        type: "Cargo Vessel",
        image: "./images/img8.jpg",
        startingBid: 650000,
        currentBid: 650000,
        duration: 1100,
        format: "Open",
        bids: 0
    },

    {
        id: 9,
        name: "Northern Wave",
        type: "Bulk Carrier",
        image: "./images/img9.jpg",
        startingBid: 2200000,
        currentBid: 2200000,
        duration: 12000,
        format: "Open",
        bids: 0
    },

    {
        id: 10,
        name: "Oceanic Voyager",
        type: "Oil Tanker",
        image: "./images/img10.jpg",
        startingBid: 1800000,
        currentBid: 1800000,
        duration: 15000,
        format: "Open",
        bids: 0
    }

];


// ======================================
// 2. LOCAL STORAGE
// ======================================

const STORAGE_KEY = "auctionData";
const DISPLAY_LIMIT = 10;

let auctions;

function loadAuctions() {

    let savedData = null;

    try {
        savedData = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
        console.warn("Browser storage is unavailable. Using the default auction data.", error);
    }

    if (savedData) {

        try {
            auctions = JSON.parse(savedData);
        } catch (error) {
            console.error("Unable to load auction data:", error);
            auctions = null;
        }

    }

    if (!Array.isArray(auctions) || auctions.length !== initialAuctions.length) {

        const now = Date.now();

        auctions = initialAuctions.map(auction => ({

            ...auction,

            startTime: now,

            endTime: now + auction.duration * 1000,

            status: "ongoing",

            highestBidder: null

        }));

        saveAuctions();

    } else {

        const now = Date.now();
        const savedById = new Map(
            auctions
                .filter(auction => auction && auction.id)
                .map(auction => [auction.id, auction])
        );

        auctions = initialAuctions.map(initialAuction => {
            const savedAuction = savedById.get(initialAuction.id);

            if (!savedAuction) {
                return {
                    ...initialAuction,
                    startTime: now,
                    endTime: now + initialAuction.duration * 1000,
                    status: "ongoing",
                    highestBidder: null
                };
            }

            const hasActiveTimer =
                savedAuction.status === "ongoing" &&
                Number(savedAuction.endTime) > now;

            if (hasActiveTimer) {
                return {
                    ...initialAuction,
                    ...savedAuction,
                    status: "ongoing",
                    image: savedAuction.image &&
                        savedAuction.image !== "./images/img1.jpg"
                        ? savedAuction.image
                        : initialAuction.image
                };
            }

            return {
                ...initialAuction,
                bids: Number(savedAuction.bids) || 0,
                currentBid: Math.max(
                    initialAuction.currentBid,
                    Number(savedAuction.currentBid) || initialAuction.currentBid
                ),
                highestBidder: savedAuction.highestBidder || null,
                startTime: now,
                endTime: now + initialAuction.duration * 1000,
                status: "ongoing"
            };
        });

        saveAuctions();

    }

}
//  Browser storage

function saveAuctions() {

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(auctions)
        );
    } catch (error) {
        console.warn("Auction changes could not be saved in browser storage.", error);
    }

}

// Dom elements
// ======================================
// 3. ELEMENTS
// ======================================

const auctionContainer =
    document.getElementById("auctionContainer");

const searchInput =
    document.getElementById("searchInput");

const sortSelect =
    document.getElementById("sortSelect");

const activeCount =
    document.getElementById("activeCount");

const totalBids =
    document.getElementById("totalBids");

const resultCount =
    document.getElementById("resultCount");

const emptyMessage =
    document.getElementById("emptyMessage");

const successModal =
    document.getElementById("successModal");

const successMessage =
    document.getElementById("successMessage");

const detailsModal =
    document.getElementById("detailsModal");

const detailImage =
    document.getElementById("detailImage");

const detailName =
    document.getElementById("detailName");

const detailType =
    document.getElementById("detailType");

const detailAuctionId =
    document.getElementById("detailAuctionId");

const detailFormat =
    document.getElementById("detailFormat");

const detailStartDate =
    document.getElementById("detailStartDate");

const detailStartTime =
    document.getElementById("detailStartTime");

const detailStartingPrice =
    document.getElementById("detailStartingPrice");

const detailHighestBidder =
    document.getElementById("detailHighestBidder");

const detailTimer =
    document.getElementById("detailTimer");

const detailCurrentBid =
    document.getElementById("detailCurrentBid");

const detailBidCount =
    document.getElementById("detailBidCount");

const detailBidInput =
    document.getElementById("detailBidInput");

const detailBidError =
    document.getElementById("detailBidError");

let selectedAuctionId = null;


// ======================================
// 4. PRICE FORMAT
// ======================================

function formatPrice(price) {

    return "$" + Number(price).toLocaleString("en-US");

}

function formatRemainingTime(remaining) {

    const totalSeconds = Math.max(0, Math.floor(remaining / 1000));

    const hours = Math.floor(totalSeconds / 3600);

    const minutes = Math.floor((totalSeconds % 3600) / 60);

    const seconds = totalSeconds % 60;

    return (
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}`
    );

}

function openAuctionDetails(id) {

    checkExpiredAuctions();

    const auction = auctions.find(item => item.id === id);

    if (!auction || auction.status !== "ongoing") {
        renderAuctions();
        return;
    }

    selectedAuctionId = id;

    detailImage.src = auction.image;
    detailImage.alt = auction.name;
    detailName.textContent = auction.name;
    detailType.textContent = auction.type;
    detailAuctionId.textContent = `#AUC-${String(auction.id).padStart(3, "0")}`;
    detailFormat.textContent = auction.format;
    detailStartDate.textContent = new Date(auction.startTime).toLocaleDateString();
    detailStartTime.textContent = new Date(auction.startTime).toLocaleTimeString(
        [],
        { hour: "2-digit", minute: "2-digit" }
    );
    detailStartingPrice.textContent = formatPrice(auction.startingBid);
    detailHighestBidder.textContent = auction.highestBidder || "No bids yet";
    detailTimer.textContent = formatRemainingTime(auction.endTime - Date.now());
    detailCurrentBid.textContent = formatPrice(auction.currentBid);
    detailBidCount.textContent = auction.bids;
    detailBidInput.value = "";
    detailBidInput.min = auction.currentBid + 1;
    detailBidInput.placeholder = `Minimum ${formatPrice(auction.currentBid + 1)}`;
    detailBidError.textContent = "";

    detailsModal.classList.remove("hidden");
    detailsModal.classList.add("flex");
    detailBidInput.focus();

}

function closeAuctionDetails() {

    detailsModal.classList.add("hidden");
    detailsModal.classList.remove("flex");
    selectedAuctionId = null;

}


// ======================================
// 5. UPDATE EXPIRED AUCTIONS
// ======================================

function checkExpiredAuctions() {

    let changed = false;

    auctions.forEach(auction => {

        if (
            auction.status === "ongoing" &&
            Date.now() >= auction.endTime
        ) {

            auction.status = "finished";

            auction.finishedAt = Date.now();

            changed = true;

        }

    });

    if (changed) {
        saveAuctions();
    }

}


// ======================================
// 6. RENDER AUCTION CARDS
// ======================================

function renderAuctions() {

    checkExpiredAuctions();

    auctionContainer.innerHTML = "";

    const searchValue =
        searchInput.value.toLowerCase().trim();

    let filteredAuctions = auctions.filter(auction => {

        return (
            auction.status === "ongoing" &&
            (
                auction.name.toLowerCase().includes(searchValue) ||
                auction.type.toLowerCase().includes(searchValue)
            )
        );

    });


    // SORTING

    const sortValue = sortSelect.value;

    if (sortValue === "low") {

        filteredAuctions.sort(
            (a, b) => a.currentBid - b.currentBid
        );

    }

    else if (sortValue === "high") {

        filteredAuctions.sort(
            (a, b) => b.currentBid - a.currentBid
        );

    }

    else if (sortValue === "ending") {

        filteredAuctions.sort(
            (a, b) => a.endTime - b.endTime
        );

    }


    // COUNTS

    const activeAuctions = auctions.filter(
        auction => auction.status === "ongoing"
    );

    activeCount.textContent = activeAuctions.length;

    totalBids.textContent = auctions.reduce(
        (total, auction) => total + auction.bids,
        0
    );

    resultCount.textContent =
        `Showing ${Math.min(filteredAuctions.length, DISPLAY_LIMIT)} of ${filteredAuctions.length} auctions`;


    // EMPTY MESSAGE

    if (filteredAuctions.length === 0) {

        emptyMessage.classList.remove("hidden");

        return;

    }

    emptyMessage.classList.add("hidden");


    // CREATE CARDS

    filteredAuctions.slice(0, DISPLAY_LIMIT).forEach(auction => {

        const card = document.createElement("article");

        card.className =
            "overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl";


        card.innerHTML = `

            <!-- PRODUCT IMAGE -->

            <button type="button"
                class="relative block w-full overflow-hidden"
                data-details-id="${auction.id}"
                aria-label="View details for ${auction.name}">
                <img src="${auction.image}" alt="${auction.name}"
                    class="h-56 w-full object-cover transition duration-300 hover:scale-[1.02]" loading="lazy">
                <span class="absolute left-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
                    ● LIVE AUCTION
                </span>
            </button>

            <!-- Auction card: Main content -->
            <div class="p-3">
                <!-- Auction card: Vessel type and auction ID -->
                <div class="flex items-center justify-between gap-3">
                    <span class="text-xs font-bold uppercase tracking-wide text-blue-600">${auction.type}</span>
                    <span class="text-xs font-semibold text-slate-400">#AUC-${String(auction.id).padStart(3, "0")}</span>
                </div>

                <h3 class="mt-1 truncate text-lg font-bold text-slate-900">${auction.name}</h3>

                <!-- Auction card: Starting and highest prices -->
                <div class="mt-2 grid grid-cols-2 gap-2">
                    <!-- Auction card: Starting price -->
                    <div class="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5">
                        <p class="text-xs text-slate-500">Starting Price</p>
                        <p class="mt-0.5 text-sm font-bold text-slate-900">${formatPrice(auction.startingBid)}</p>
                    </div>
                    <!-- Auction card: Highest bid -->
                    <div class="rounded-lg border border-blue-200 bg-blue-50 px-2 py-1.5">
                        <p class="text-xs font-semibold text-blue-700">Highest Bid</p>
                        <p class="mt-0.5 text-sm font-bold text-blue-700">${formatPrice(auction.currentBid)}</p>
                    </div>
                </div>

                <!-- Auction card: Total bid count -->
                <div class="mt-2 flex items-center justify-between text-xs">
                    <span class="text-slate-500">Total Bids</span>
                    <span class="font-bold text-slate-900">${auction.bids}</span>
                </div>

                <!-- Auction card: Remaining time -->
                <div class="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-center">
                    <p class="text-xs text-slate-500">Ends in</p>
                    <!-- Auction card: Live countdown -->
                    <div id="timer-${auction.id}" class="mt-0.5 font-mono text-base font-bold text-slate-900">Loading...</div>
                </div>

                <!-- Auction card: Bid entry form -->
                <div class="mt-2">
                    <label for="bid-${auction.id}" class="block text-xs font-semibold text-slate-700">
                        Enter Your Bid Amount
                    </label>
                    <input type="number" id="bid-${auction.id}"
                        class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                        placeholder="Minimum ${formatPrice(auction.currentBid + 1)}"
                        min="${auction.currentBid + 1}" step="1">
                    <button type="button"
                        class="mt-1.5 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                        data-bid-id="${auction.id}">
                        Place Bid →
                    </button>
                    <p id="error-${auction.id}" class="mt-1 min-h-4 text-xs text-red-600"></p>
                </div>
            </div>

        `;


        auctionContainer.appendChild(card);

    });

    updateTimers();

}


// ======================================
// 7. COUNTDOWN TIMER
// ======================================

function updateTimers() {

    const now = Date.now();

    auctions.forEach(auction => {

        if (auction.status !== "ongoing") {
            return;
        }

        const remaining = auction.endTime - now;

        if (selectedAuctionId === auction.id) {
            detailTimer.textContent = formatRemainingTime(remaining);
        }

        if (remaining <= 0) {

            auction.status = "finished";

            auction.finishedAt = now;

            if (selectedAuctionId === auction.id) {
                closeAuctionDetails();
            }

            saveAuctions();

            renderAuctions();

            return;

        }

        const timerElement =
            document.getElementById(`timer-${auction.id}`);

        if (timerElement) {
            timerElement.textContent = formatRemainingTime(remaining);
        }

    });

}


// ======================================
// 8. PLACE BID
// ======================================

function placeBid(id, inputElement, errorElement) {

    checkExpiredAuctions();

    const auction = auctions.find(
        item => item.id === id
    );


    if (!auction || auction.status !== "ongoing") {

        alert("This auction is no longer available.");

        renderAuctions();

        return;

    }


    if (Date.now() >= auction.endTime) {

        auction.status = "finished";

        auction.finishedAt = Date.now();

        saveAuctions();

        renderAuctions();

        alert("Auction time has expired.");

        return;

    }


    const bidInput =
        inputElement || document.getElementById(`bid-${id}`);

    const bidError =
        errorElement || document.getElementById(`error-${id}`);

    const bidAmount =
        Number(bidInput.value);


    // VALIDATION

    if (
        bidInput.value.trim() === "" ||
        !Number.isFinite(bidAmount) ||
        bidAmount <= auction.currentBid
    ) {

        bidError.textContent =
            `Enter an amount greater than ${formatPrice(auction.currentBid)}.`;

        bidInput.focus();

        return;

    }


    // UPDATE CURRENT BID

    auction.currentBid = bidAmount;

    auction.bids += 1;

    auction.highestBidder = "Demo User";

    auction.lastBidAt = Date.now();


    saveAuctions();


    // SUCCESS MESSAGE

    successMessage.textContent =

        `Your bid of ${formatPrice(bidAmount)} for ${auction.name} has been accepted.`;

    if (inputElement === detailBidInput) {
        closeAuctionDetails();
    }

    successModal.classList.remove("hidden");

    successModal.classList.add("flex");


    renderAuctions();

}


// ======================================
// 9. BID BUTTON EVENT
// ======================================

auctionContainer.addEventListener("click", function(event) {

    const detailsButton = event.target.closest("[data-details-id]");

    if (detailsButton) {
        openAuctionDetails(Number(detailsButton.dataset.detailsId));
        return;
    }

    const button = event.target.closest("[data-bid-id]");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.bidId);

    placeBid(id);

});


// ======================================
// 10. SEARCH
// ======================================

searchInput.addEventListener("input", function() {

    renderAuctions();

});


// ======================================
// 11. SORTING
// ======================================

sortSelect.addEventListener("change", function() {

    renderAuctions();

});


// ======================================
// 12. CLOSE SUCCESS MODAL
// ======================================

document.getElementById("closeModal")
    .addEventListener("click", function() {

        successModal.classList.add("hidden");

        successModal.classList.remove("flex");

    });

document.getElementById("closeDetails")
    .addEventListener("click", closeAuctionDetails);

detailsModal.addEventListener("click", function(event) {

    if (event.target === detailsModal) {
        closeAuctionDetails();
    }

});

document.getElementById("detailBidButton")
    .addEventListener("click", function() {

        if (selectedAuctionId !== null) {
            placeBid(selectedAuctionId, detailBidInput, detailBidError);
        }

    });

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && !detailsModal.classList.contains("hidden")) {
        closeAuctionDetails();
    }

});


// ======================================
// 13. START APPLICATION
// ======================================

loadAuctions();

renderAuctions();


// UPDATE TIMER EVERY SECOND

setInterval(function() {

    updateTimers();

}, 1000);


// CHECK EXPIRY WHEN USER RETURNS TO PAGE

document.addEventListener("visibilitychange", function() {

    if (!document.hidden) {

        renderAuctions();

    }

});

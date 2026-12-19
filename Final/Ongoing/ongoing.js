// 1. AUCTION DATA (added by the admin, saved in local storage)

const STORAGE_KEY = "bideasyAuctions";

function formatDate(timestamp) {
    const date = new Date(timestamp);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

function formatTime(timestamp) {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const hour = hours % 12 || 12;
    const minute = String(date.getMinutes()).padStart(2, "0");
    const second = String(date.getSeconds()).padStart(2, "0");
    const period = hours >= 12 ? "PM" : "AM";
    return `${hour}:${minute}:${second} ${period}`;
}

function getAuctions() {

    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        return [];
    }

}

function saveAuctions(list) {

    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));

}

// Status is decided by the admin's start and end time
function getStatus(auction) {

    const now = Date.now();

    if (auction.cancelled) return "cancelled";
    if (now < auction.startTime) return "upcoming";
    if (now < auction.endTime) return "ongoing";
    return "finished";

}

// Logged in user
const loggedUser = JSON.parse(localStorage.getItem("user") || "null");

let auctions = getAuctions();


// 2. DOM ELEMENTS

const auctionContainer = document.getElementById("auctionContainer");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const activeCount = document.getElementById("activeCount");
const totalBids = document.getElementById("totalBids");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");
const successModal = document.getElementById("successModal");
const successMessage = document.getElementById("successMessage");
const detailsModal = document.getElementById("detailsModal");
const detailImage = document.getElementById("detailImage");
const detailName = document.getElementById("detailName");
const detailType = document.getElementById("detailType");
const detailAuctionId = document.getElementById("detailAuctionId");
const detailFormat = document.getElementById("detailFormat");
const detailStartDate = document.getElementById("detailStartDate");
const detailStartTime = document.getElementById("detailStartTime");
const detailStartingPrice = document.getElementById("detailStartingPrice");
const detailHighestBidder = document.getElementById("detailHighestBidder");
const detailTimer = document.getElementById("detailTimer");
const detailCurrentBid = document.getElementById("detailCurrentBid");
const detailBidCount = document.getElementById("detailBidCount");
const detailBidInput = document.getElementById("detailBidInput");
const detailBidError = document.getElementById("detailBidError");

let selectedAuctionId = null;


// 3. PRICE AND TIME FORMATTING

function formatPrice(price) {

    return "₹" + Number(price).toLocaleString("en-IN");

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

// Get only the ongoing auctions
function getOngoing() {

    return auctions.filter(auction => getStatus(auction) === "ongoing");

}


// 4. AUCTION DETAILS WINDOW

function openAuctionDetails(id) {

    auctions = getAuctions();

    const auction = auctions.find(item => item.id === id);

    if (!auction || getStatus(auction) !== "ongoing") {
        renderAuctions();
        return;
    }

    selectedAuctionId = id;

    detailImage.src = auction.image;
    detailImage.onerror = function () {
        detailImage.onerror = null;
        detailImage.src = auction.image2 || "";
    };
    detailImage.alt = auction.name;
    detailName.textContent = auction.name;
    detailType.textContent = auction.category + " / " + auction.variety;
    detailAuctionId.textContent = `#AUC-${String(auction.id).slice(-4)}`;
    detailFormat.textContent = "Open";
    detailStartDate.textContent = formatDate(auction.startTime);
    detailStartTime.textContent = formatTime(auction.startTime);
    detailStartingPrice.textContent = formatPrice(auction.startPrice);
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


// 5. RENDER AUCTION CARDS

function renderAuctions() {

    // Read the latest data from local storage
    auctions = getAuctions();

    auctionContainer.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase().trim();

    let filteredAuctions = getOngoing().filter(auction => {

        return (
            auction.name.toLowerCase().includes(searchValue) ||
            auction.category.toLowerCase().includes(searchValue) ||
            auction.variety.toLowerCase().includes(searchValue)
        );

    });


    // SORTING

    const sortValue = sortSelect.value;

    if (sortValue === "low") {
        filteredAuctions.sort((a, b) => a.currentBid - b.currentBid);
    }
    else if (sortValue === "high") {
        filteredAuctions.sort((a, b) => b.currentBid - a.currentBid);
    }
    else if (sortValue === "ending") {
        filteredAuctions.sort((a, b) => a.endTime - b.endTime);
    }


    // COUNTS

    activeCount.textContent = getOngoing().length;

    totalBids.textContent = getOngoing().reduce(
        (total, auction) => total + auction.bids,
        0
    );

    resultCount.textContent = `Showing ${filteredAuctions.length} auctions`;


    // EMPTY MESSAGE

    if (filteredAuctions.length === 0) {
        emptyMessage.classList.remove("hidden");
        return;
    }

    emptyMessage.classList.add("hidden");


    // CREATE CARDS

    filteredAuctions.forEach(auction => {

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
onerror="this.onerror=null;this.src='${auction.image2 || ""}'"
class="h-56 w-full object-cover transition duration-300 hover:scale-[1.02]" loading="lazy">
<span class="absolute left-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
● LIVE AUCTION
</span>
</button>

<div class="p-3">

<div class="flex items-center justify-between gap-3">
<span class="text-xs font-bold uppercase tracking-wide text-blue-600">${auction.category} / ${auction.variety}</span>
<span class="text-xs font-semibold text-slate-400">#AUC-${String(auction.id).slice(-4)}</span>
</div>

<h3 class="mt-1 truncate text-lg font-bold text-slate-900">${auction.name}</h3>

<div class="mt-2 grid grid-cols-2 gap-2">
<div class="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5">
<p class="text-xs text-slate-500">Starting Price</p>
<p class="mt-0.5 text-sm font-bold text-slate-900">${formatPrice(auction.startPrice)}</p>
</div>
<div class="rounded-lg border border-blue-200 bg-blue-50 px-2 py-1.5">
<p class="text-xs font-semibold text-blue-700">Highest Bid</p>
<p class="mt-0.5 text-sm font-bold text-blue-700">${formatPrice(auction.currentBid)}</p>
</div>
</div>

<div class="mt-2 flex items-center justify-between text-xs">
<span class="text-slate-500">Total Bids</span>
<span class="font-bold text-slate-900">${auction.bids}</span>
</div>

<div class="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-center">
<p class="text-xs text-slate-500">Ends in</p>
<div id="timer-${auction.id}" class="mt-0.5 font-mono text-base font-bold text-slate-900">Loading...</div>
</div>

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


// 6. COUNTDOWN TIMER

function updateTimers() {

    const now = Date.now();
    let expiredAny = false;

    getOngoing().forEach(auction => {

        const remaining = auction.endTime - now;

        if (selectedAuctionId === auction.id) {
            detailTimer.textContent = formatRemainingTime(remaining);
        }

        const timerElement = document.getElementById(`timer-${auction.id}`);

        if (timerElement) {
            timerElement.textContent = formatRemainingTime(remaining);
        }

    });

    // Cards whose time is over must be removed from this page.
    // An auction that just started also needs to appear.
    const shownCards = auctionContainer.querySelectorAll("[id^='timer-']").length;
    const expiredCards = Array.from(auctionContainer.querySelectorAll("[id^='timer-']"))
        .some(el => {
            const id = Number(el.id.replace("timer-", ""));
            const found = auctions.find(item => item.id === id);
            return !found || now >= found.endTime;
        });

    if (expiredCards) {
        closeAuctionDetails();
        renderAuctions();
    }

}


// 7. PLACE BID

function placeBid(id, inputElement, errorElement) {

    // Admin cannot bid and guests must login first
    if (!loggedUser) {
        alert("Please login to place a bid.");
        window.location.href = "/Online-Bidding/Final/Login/Register/login.html";
        return;
    }

    if (loggedUser.role === "admin") {
        alert("Admin cannot place bids.");
        return;
    }

    auctions = getAuctions();

    const auction = auctions.find(item => item.id === id);

    if (!auction || getStatus(auction) !== "ongoing") {
        alert("This auction is no longer available.");
        renderAuctions();
        return;
    }

    const bidInput = inputElement || document.getElementById(`bid-${id}`);
    const bidError = errorElement || document.getElementById(`error-${id}`);
    const bidAmount = Number(bidInput.value);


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
    auction.highestBidder = loggedUser.name;
    auction.lastBidAt = Date.now();

    saveAuctions(auctions);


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


// 8. EVENTS

auctionContainer.addEventListener("click", function (event) {

    const detailsButton = event.target.closest("[data-details-id]");

    if (detailsButton) {
        openAuctionDetails(Number(detailsButton.dataset.detailsId));
        return;
    }

    const button = event.target.closest("[data-bid-id]");

    if (!button) {
        return;
    }

    placeBid(Number(button.dataset.bidId));

});

searchInput.addEventListener("input", renderAuctions);

sortSelect.addEventListener("change", renderAuctions);

document.getElementById("closeModal")
    .addEventListener("click", function () {

        successModal.classList.add("hidden");
        successModal.classList.remove("flex");

    });

document.getElementById("closeDetails")
    .addEventListener("click", closeAuctionDetails);

detailsModal.addEventListener("click", function (event) {

    if (event.target === detailsModal) {
        closeAuctionDetails();
    }

});

document.getElementById("detailBidButton")
    .addEventListener("click", function () {

        if (selectedAuctionId !== null) {
            placeBid(selectedAuctionId, detailBidInput, detailBidError);
        }

    });

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && !detailsModal.classList.contains("hidden")) {
        closeAuctionDetails();
    }

});

// Update when another tab (admin) changes the data
window.addEventListener("storage", function (event) {

    if (event.key === STORAGE_KEY) {
        renderAuctions();
    }

});


// 9. START APPLICATION

renderAuctions();

// Update timer every second
setInterval(updateTimers, 1000);

// Check for newly started auctions every 5 seconds
setInterval(function () {

    const newCount = getAuctions().filter(a => getStatus(a) === "ongoing").length;

    if (newCount !== getOngoing().length) {
        renderAuctions();
    }

}, 5000);

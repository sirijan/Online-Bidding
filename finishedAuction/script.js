const STORAGE_KEY = "auctionData";

const finishedContainer =
    document.getElementById("finishedContainer");

const emptyFinished =
    document.getElementById("emptyFinished");

const finishedCount =
    document.getElementById("finishedCount");

const finishedBids =
    document.getElementById("finishedBids");

const highestBid =
    document.getElementById("highestBid");

const resultCount =
    document.getElementById("resultCount");

function formatPrice(price) {
    return "$" + Number(price).toLocaleString("en-US");
}

function formatFinishedDate(timestamp) {
    if (!timestamp) {
        return "Time unavailable";
    }

    return new Date(timestamp).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short"
    });
}

function loadFinishedAuctions() {
    let auctions = [];

    try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        const parsedData = savedData ? JSON.parse(savedData) : [];

        if (Array.isArray(parsedData)) {
            auctions = parsedData.filter(
                auction =>
                    auction &&
                    auction.status === "finished"
            );
        }
    } catch (error) {
        console.error("Unable to load finished auctions:", error);
    }

    auctions.sort((a, b) =>
        (Number(b.finishedAt) || 0) -
        (Number(a.finishedAt) || 0)
    );

    const selectedId = Number(
        new URLSearchParams(window.location.search).get("id")
    );

    finishedCount.textContent = auctions.length;
    finishedBids.textContent = auctions.reduce(
        (total, auction) => total + (Number(auction.bids) || 0),
        0
    );
    highestBid.textContent = formatPrice(
        auctions.reduce(
            (maximum, auction) =>
                Math.max(maximum, Number(auction.currentBid) || 0),
            0
        )
    );
    resultCount.textContent =
        `Showing ${auctions.length} of ${auctions.length} auctions`;

    if (auctions.length === 0) {
        emptyFinished.classList.remove("hidden");
        return;
    }

    emptyFinished.classList.add("hidden");
    finishedContainer.innerHTML = "";

    auctions.forEach(auction => {
        const card = document.createElement("article");
        card.className =
            "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm";

        if (selectedId === Number(auction.id)) {
            card.className += " ring-2 ring-blue-500";
        }

        card.innerHTML = `
            <div class="relative">
                <img src="../ongoAuction/${auction.image.replace("./", "")}"
                    alt="${auction.name}"
                    class="h-56 w-full object-cover">
                <span class="absolute left-3 top-3 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
                    FINISHED
                </span>
            </div>

            <div class="p-4">
                <div class="flex items-center justify-between gap-3">
                    <span class="text-xs font-bold uppercase tracking-wide text-slate-500">
                        ${auction.type}
                    </span>
                    <span class="text-xs font-semibold text-slate-400">
                        #AUC-${String(auction.id).padStart(3, "0")}
                    </span>
                </div>

                <h3 class="mt-1 truncate text-lg font-bold text-slate-900">
                    ${auction.name}
                </h3>

                <div class="mt-3 grid grid-cols-2 gap-2">
                    <div class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                        <p class="text-xs text-slate-500">Starting Price</p>
                        <p class="mt-1 text-sm font-bold text-slate-900">
                            ${formatPrice(auction.startingBid)}
                        </p>
                    </div>
                    <div class="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
                        <p class="text-xs font-semibold text-emerald-700">Winning Bid</p>
                        <p class="mt-1 text-sm font-bold text-emerald-700">
                            ${formatPrice(auction.currentBid)}
                        </p>
                    </div>
                </div>

                <div class="mt-3 flex items-center justify-between text-xs">
                    <span class="text-slate-500">Winning bidder</span>
                    <span class="font-bold text-slate-900">
                        ${auction.highestBidder || "No bids"}
                    </span>
                </div>

                <div class="mt-2 flex items-center justify-between text-xs">
                    <span class="text-slate-500">Total bids</span>
                    <span class="font-bold text-slate-900">
                        ${Number(auction.bids) || 0}
                    </span>
                </div>

                <div class="mt-3 rounded-lg border border-slate-200 px-3 py-2 text-center">
                    <p class="text-xs text-slate-500">Finished at</p>
                    <p class="mt-1 text-sm font-semibold text-slate-900">
                        ${formatFinishedDate(auction.finishedAt)}
                    </p>
                </div>
            </div>
        `;

        finishedContainer.appendChild(card);
    });
}

loadFinishedAuctions();

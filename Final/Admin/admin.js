const STORAGE_KEY = "bideasyAuctions";

// only admin can open this page
var user = JSON.parse(localStorage.getItem("user") || "null");
if (!user || user.role !== "admin") {
    alert("Only admin can open this page");
    window.location.href = "/Online-Bidding/Final/Login/Register/login.html";
}

function getAuctions() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch (error) { return []; }
}

function saveAuctions(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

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

function getStatus(a) {
    var now = Date.now();
    if (a.cancelled) return "cancelled";
    if (now < a.startTime) return "upcoming";
    if (now < a.endTime) return "ongoing";
    return "finished";
}

function showTable() {
    var list = getAuctions();
    var table = document.getElementById("adminTable");
    table.innerHTML = "";

    list.forEach(function (a) {
        var status = getStatus(a);
        var row = document.createElement("tr");
        row.innerHTML = `
<td><img src="${a.image}" alt="" onerror="this.onerror=null;this.src='${a.image2 || ''}'"></td>
<td>${a.name}</td>
<td>${a.category} / ${a.variety}</td>
<td>${formatDateTime(a.startTime)}</td>
<td>${formatDateTime(a.endTime)}</td>
<td>₹${a.startPrice.toLocaleString("en-IN")}</td>
<td>${status}</td>
<td>
${status !== "finished" && status !== "cancelled" ? `<button data-cancel="${a.id}">Cancel</button>` : ""}
<button data-delete="${a.id}">Delete</button>
</td>`;
        table.appendChild(row);
    });
}

document.getElementById("productForm").addEventListener("submit", function (event) {
    event.preventDefault();
    var error = document.getElementById("error");
    var start = new Date(document.getElementById("pStart").value).getTime();
    var end = new Date(document.getElementById("pEnd").value).getTime();

    if (end <= start) {
        error.textContent = "End time must be after start time";
        return;
    }
    if (end <= Date.now()) {
        error.textContent = "End time must be in the future";
        return;
    }
    error.textContent = "";

    var list = getAuctions();
    var price = Number(document.getElementById("pPrice").value);

    list.push({
        id: Date.now(),
        name: document.getElementById("pName").value.trim(),
        category: document.getElementById("pCategory").value.trim(),
        variety: document.getElementById("pVariety").value.trim(),
        image: document.getElementById("pImage1").value.trim(),
        image2: document.getElementById("pImage2").value.trim(),
        startPrice: price,
        currentBid: price,
        bids: 0,
        highestBidder: null,
        startTime: start,
        endTime: end,
        cancelled: false
    });

    saveAuctions(list);
    document.getElementById("productForm").reset();
    showTable();
});

document.getElementById("adminTable").addEventListener("click", function (event) {
    var list = getAuctions();
    var cancelId = event.target.dataset.cancel;
    var deleteId = event.target.dataset.delete;

    if (cancelId) {
        list.forEach(function (a) {
            if (a.id === Number(cancelId)) a.cancelled = true;
        });
    }
    if (deleteId) {
        list = list.filter(function (a) { return a.id !== Number(deleteId); });
    }
    if (cancelId || deleteId) {
        saveAuctions(list);
        showTable();
    }
});

document.getElementById("logoutLink").addEventListener("click", function () {
    localStorage.removeItem("user");
    window.location.href = "/Online-Bidding/Final/Login/Register/login.html";
});

showTable();
setInterval(showTable, 5000);

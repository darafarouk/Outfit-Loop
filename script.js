function renderRentalRequest(id) {
    const product = getProduct(id);
    if (!product) return renderItemDetails(id);
    if (product.ownerId === savedAccount.id) {
        showToast("You cannot rent your own item!");
        location.hash = `item-${id}`;
        return;
    }
    app.innerHTML = `
        ${standardHeader("Rental Request", `item-${id}`)}
        <section class="rental-request-screen">
            <h2>Rent this Item:</h2>
            <div class="rental-product-card">
                <img src="${product.image}" alt="${product.name}">
                <strong>${product.name}</strong>
                <span>${product.price} EGP/day</span>
            </div>
            <form onsubmit="submitRentalRequest(event, '${product.id}')">
                <h3>Select Rental Dates:</h3>
                <label><span>Start Date</span><span class="date-input-wrap"><input id="rental-start" type="date" onchange="updateRentalTotal(${product.price})" required></span></label>
                <label><span>End Date</span><span class="date-input-wrap"><input id="rental-end" type="date" onchange="updateRentalTotal(${product.price})" required></span></label>
                <div class="rental-totals">
                    <span>Rental Duration:</span><strong id="rental-duration"> - day(s)</strong>
                    <span>Price Per Day:</span><strong>${product.price} EGP</strong>
                    <span>Total Cost:</span><strong id="rental-total"> - EGP</strong>
                </div>
                <button class="btn submit-rental" type="submit">SUBMIT RENTAL REQUEST</button>
            </form>
        </section>
    `;
}

// ===== parseDisplayDate =====
function parseDisplayDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value.trim())) return null;
    const [year, month, day] = value.trim().split("-").map(Number);
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
    date.setHours(0, 0, 0, 0);
    return date;
}

// ===== formatRentalDate =====
function formatRentalDate(value) {
    const date = parseDisplayDate(value);
    return date ? date.toLocaleDateString("en-GB") : value;
}

// ===== updateRentalTotal =====
function updateRentalTotal(price) {
    const startText = document.getElementById("rental-start")?.value || "";
    const endText = document.getElementById("rental-end")?.value || "";
    const start = parseDisplayDate(startText);
    const end = parseDisplayDate(endText);
    const duration = document.getElementById("rental-duration");
    const total = document.getElementById("rental-total");
    if (!start || !end || end <= start) {
        if (duration) duration.textContent = "- day(s)";
        if (total) total.textContent = "- EGP";
        return;
    }
    const days = Math.round((end - start) / 86400000);
    if (duration) duration.textContent = `${days} day(s)`;
    if (total) total.textContent = `${days * price} EGP`;
}

// ===== submitRentalRequest =====
function submitRentalRequest(event, productId) {
    event.preventDefault();
    const product = getProduct(productId);
    if (!product || product.ownerId === savedAccount.id) {
        showToast("You cannot rent your own item!");
        location.hash = product ? `item-${productId}` : "browse";
        return;
    }
    const startText = document.getElementById("rental-start").value.trim();
    const endText = document.getElementById("rental-end").value.trim();
    const start = parseDisplayDate(startText);
    const end = parseDisplayDate(endText);
    if (!product || !start || !end || end <= start) {
        showToast("Please select valid dates. End date must be after start date.");
        return;
    }
    const requestId = Date.now();

    rentalRequests.unshift({
        id: requestId,
        productId,
        item: product.name,
        image: product.image,
        dates: `${formatRentalDate(startText)} - ${formatRentalDate(endText)}`,
        status: "Pending",
        owner: product.owner
    });

    incomingRequests.unshift({
        id: requestId,
        productId,
        item: product.name,
        image: product.image,
        dates: `${formatRentalDate(startText)} - ${formatRentalDate(endText)}`,
        status: "Pending",
        requester: profileData.name,
        ownerId: product.ownerId
    });

    localStorage.setItem("incomingRequests", JSON.stringify(incomingRequests));
    showToast("Rental request submitted!");
    location.hash = "tracking";
}
const app = document.getElementById("app");
const appShell = document.querySelector(".app-shell");
let savedAccount = null;

try {
    savedAccount = JSON.parse(localStorage.getItem("outfitLoopAccount"));
} catch (error) {
    savedAccount = null;
}
let products = [
    {
        id: "dress",
        name: "Floral Dress",
        category: "Dresses",
        size: "M",
        price: 300,
        owner: "Mariam Adel",
        ownerId: "demo-mariam",
        image: "assets/floral dress.png",
        desc: "A flowy floral dress, perfect for summer days!"
    },
    {
        id: "jacket",
        name: "Denim Jacket",
        category: "Jackets",
        size: "XL",
        price: 100,
        owner: "Sara Ahmed",
        ownerId: "demo-sara",
        image: "assets/jacket-2.png",
        desc: "A classic denim jacket."
    },
    {
        id: "coat",
        name: "Coat",
        category: "Coats",
        size: "S",
        price: 500,
        owner: "Walaa Ahmed",
        ownerId: "demo-walaa",
        image: "assets/coat.png",
        desc: "A warm cozy coat for cold days."
    }
];
let wishlist = [];
let myListings = [];
let editingListingId = null;
let removeListingId = null;
let profileData = {
    name: savedAccount ? savedAccount.name : "",
    email: savedAccount ? savedAccount.email : "",
    bio: ""
};
let filters = { category: "All", size: "All", sort: "low-high" };
let filtersApplied = false;
let browseCategory = "All";
let trackingFilter = "All Requests";
let lastDetailId = "dress";
let rentalRequests = [
];
let incomingRequests = JSON.parse(
    localStorage.getItem("incomingRequests")
) || [];
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timeout);
    showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2200);
}
function getProduct(id) {
    return products.find(product => String(product.id) === String(id));
}
function productCard(product) {
    const saved = wishlist.includes(product.id);
    return `
        <div class="product-card">
            <button class="heart ${saved ? "saved" : ""}" onclick="toggleWishlist('${product.id}')">${saved ? "♥" : "♡"}</button>
            <a href="#item-${product.id}">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
            </a>
            <p>${product.price} EGP/day</p>
        </div>
    `;
}
function browseProductCard(product) {
    const saved = wishlist.includes(product.id);
    return `
        <article class="browse-product-card">
            <a class="browse-image-box" href="#item-${product.id}">
                <img src="${product.image}" alt="${product.name}">
            </a>
            <div class="browse-card-meta">
                <a href="#item-${product.id}">
                    <span>Size: ${product.size}</span>
                    <span>${product.price} EGP/day</span>
                </a>
                <button class="heart ${saved ? "saved" : ""}" aria-label="${saved ? "Remove from wishlist" : "Add to wishlist"}" onclick="toggleWishlist('${product.id}')">${saved ? "♥" : "♡"}</button>
            </div>
        </article>
    `;
}

function setActiveNavigation(page) {
    const active = page.startsWith("item-") || page.startsWith("rent-") || page === "sorting" ? "browse" : page === "tracking" || page === "incoming" || page === "add-listing" || page === "my-listings" ? "profile" : page;
    document.querySelectorAll(".bottom-nav a").forEach(link => {
        link.classList.toggle("active", link.dataset.nav === active);
    });
}
function renderCreateAccount() {
    app.innerHTML = `
        <section class="create-account-screen">
            <div class="signup-brand">
                <img src="assets/logo.png" alt="Outfit Loop">
                <span>Outfit Loop</span>
            </div>

            <h1 class="signup-title">Create Account</h1>

            <form class="create-account-form" onsubmit="createAccount(event)">
                <label>
                    Full name
                    <input name="name" type="text"
                        placeholder="[enter full name]" required>
                </label>

                <label>
                    Email
                    <input name="email" type="email"
                        placeholder="[enter email]" required>
                </label>

                <label>
                    Password
                    <input name="password" type="password"
                        placeholder="[enter password]" minlength="6" required>
                </label>

                <button class="signup-button" type="submit">
                    Create Account
                </button>
            </form>
        </section>
    `;
}

function createAccount(event) {
    event.preventDefault();

    const form = event.currentTarget;

    savedAccount = {
        id: "user-" + Date.now(),
        name: form.elements.namedItem("name").value.trim(),
        email: form.elements.namedItem("email").value.trim()
    };

    localStorage.setItem(
        "outfitLoopAccount",
        JSON.stringify(savedAccount)
    );

    profileData = {
        name: savedAccount.name,
        email: savedAccount.email,
        bio: ""
    };

    location.hash = "home";
    render();
}
function render() {
        if (!savedAccount) {
        appShell.classList.add("page-create-account");
        renderCreateAccount();
        return;
    }

    appShell.classList.remove("page-create-account");
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const page = location.hash.slice(1) || "home";
    const noBrandHeader = page.startsWith("item-") || page.startsWith("rent-") || page === "sorting" || page === "incoming" || page === "tracking" || page === "item-not-found" || page === "owner-unavailable";
    appShell.classList.toggle("page-no-brand", noBrandHeader);
    appShell.classList.toggle("page-minimal-error", page === "item-not-found" || page === "owner-unavailable");
    setActiveNavigation(page);
    if (page === "home") renderHome();
    else if (page === "browse") renderBrowse();
    else if (page === "wishlist") renderWishlist();
    else if (page === "profile") renderProfile();
    else if (page.startsWith("item-")) renderItemDetails(page.slice(5));
    else if (page.startsWith("rent-")) renderRentalRequest(page.slice(5));
    else if (page === "sorting") renderSorting();
    else if (page === "add-listing") renderAddListing();
    else if (page === "my-listings") renderMyListings();
    else if (page === "tracking") renderTracking();
    else if (page === "incoming") renderIncoming();
    else if (page === "item-not-found") renderItemNotFound();
    else if (page === "owner-unavailable") renderOwnerUnavailable();
    else {
        location.hash = "home";
        renderHome();
    }
}
window.addEventListener("hashchange", render);
render();

// ===== renderSorting =====
function renderSorting() {
    app.innerHTML = `
        ${standardHeader("Filters & Sorting", "browse")}
        <section class="sorting-screen">
            <div class="filter-group">
                <h2>Category:</h2>
                <div class="filter-options category-options">
                    ${["All", "Dresses", "Jackets", "Coats", "Tops"].map(value => `<button class="filter-option ${filters.category === value ? "selected" : ""}" onclick="setFilter('category','${value}')">${value}</button>`).join("")}
                </div>
            </div>

            <div class="filter-group size-filter">
                <h2>Size:</h2>
                <div class="filter-options size-options">
                    ${["XS", "S", "M", "XL", "XXL", "All"].map(value => `<button class="filter-option ${filters.size === value ? "selected" : ""}" onclick="setFilter('size','${value}')">${value}</button>`).join("")}
                </div>
            </div>

            <div class="price-filter">
                <label for="price-sort">Sort by price:</label>
                <select id="price-sort" onchange="setFilter('sort', this.value)">
                    <option value="low-high" ${filters.sort === "low-high" ? "selected" : ""}>lowest to highest</option>
                    <option value="high-low" ${filters.sort === "high-low" ? "selected" : ""}>highest to lowest</option>
                </select>

                <div class="filter-actions">
                    <button class="btn" onclick="applyFilters()">Apply filters</button>
                    <button class="clear-filter" onclick="clearFilters()">Clear filters</button>
                </div>
            </div>

            <div class="sorting-empty-icon">!</div>
            <p class="sorting-empty-text">No items found</p>
        </section>
    `;
}

// ===== setFilter =====
function setFilter(key, value) {
    filters[key] = value;
    renderSorting();
}

// ===== applyFilters =====
function applyFilters() {
    filtersApplied = true;
    browseCategory = "All";
    location.hash = "browse";
}

// ===== clearFilters =====
function clearFilters() {
    filters = {
        category: "All",
        size: "All",
        sort: "low-high"
    };

    filtersApplied = false;
    renderSorting();
}

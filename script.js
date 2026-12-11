
// ===== renderCreateAccount =====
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

// ===== createAccount =====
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

// ===== renderProfile =====
function renderProfile() {
    app.innerHTML = `
        <section class="profile-screen">
            <h1>My Profile</h1>
            <button class="profile-avatar" type="button" onclick="location.hash='#add-listing'" aria-label="Go to Add Listing">
                <img src="assets/profile.png" alt="Profile">
            </button>
            <form class="profile-form" onsubmit="saveProfile(event)">
                <label>Full name<input name="name" value="${profileData.name}" required></label>
                <label>Email<input name="email" type="email" value="${profileData.email}" required></label>
                <label>Bio<input name="bio" value="${profileData.bio}"></label>
                <button class="btn profile-save" type="submit">Save Profile</button>
            </form>
            <div class="profile-links">
                <a href="#add-listing">Add Listing</a>
                <a href="#my-listings">My Listings</a>
                <a href="#tracking">My Rental Requests</a>
                <a href="#incoming">Incoming Rental Requests</a>
            </div>
        </section>
    `;
}

// ===== saveProfile =====
function saveProfile(event) {
    event.preventDefault();
    const form = event.currentTarget;
    profileData = { name: form.elements.namedItem("name").value.trim(), email: form.elements.namedItem("email").value.trim(), bio: form.elements.namedItem("bio").value.trim() };
    showToast("Profile updated!");
    savedAccount.name = profileData.name;
savedAccount.email = profileData.email;

localStorage.setItem(
    "outfitLoopAccount",
    JSON.stringify(savedAccount)
);
    render();
}
// ===== renderHome =====
function renderHome() {
    app.innerHTML = `
        <div id="weather" class="weather-card">Loading Cairo weather...</div>
        <section class="welcome">
            <img src="assets/image 2.png" class="welcome-image" alt="Decorative hanger">
            <div class="welcome-content">
                <h1>Rent. Swap. Repeat.</h1>
                <p>Find your next outfit without buying it!</p>
                <a href="#browse" class="browse-link">Browse Outfits →</a>
            </div>
        </section>
        <section class="popular-section">
            <div class="section-heading">
                <h2>Popular Outfits</h2>
                <a href="#browse">See All→</a>
            </div>
            <div class="product-grid">${products.filter(product => !myListings.some(item => String(item.id) === String(product.id))).map(productCard).join("")}</div>
        </section>
    `;
    loadWeather();
}

// ===== renderBrowse =====
function renderBrowse() {
    let shownProducts = [...products];
    if (browseCategory !== "All") shownProducts = shownProducts.filter(product => product.category === browseCategory);
    if (filtersApplied) {
        if (filters.category !== "All") shownProducts = shownProducts.filter(p => p.category === filters.category);
        if (filters.size !== "All") shownProducts = shownProducts.filter(p => p.size === filters.size);
        if (filters.sort === "low-high") shownProducts.sort((a, b) => a.price - b.price);
        if (filters.sort === "high-low") shownProducts.sort((a, b) => b.price - a.price);
    }
    app.innerHTML = `
        <section class="browse-screen">
            <a href="#sorting" class="browse-search-link"><img src="assets/search.png" alt=""><span>search outfits, brands.........</span></a>
            <div class="category-chips" aria-label="Filter outfits by category">
                ${["All", "Dresses", "Tops", "Jackets", "Coats"].map(category => `<button type="button" class="category-chip ${browseCategory === category ? "selected" : ""}" aria-pressed="${browseCategory === category}" onclick="setBrowseCategory('${category}')">${category}</button>`).join("")}
            </div>
            <h1 class="browse-title">Browse Outfits</h1>
            ${shownProducts.length ? `<div class="browse-grid">${shownProducts.map(browseProductCard).join("")}</div>` : `<div class="browse-empty">No items found</div>`}
        </section>`;
}

// ===== setBrowseCategory =====
function setBrowseCategory(category) {
    browseCategory = category;
    filtersApplied = false;
    renderBrowse();
}




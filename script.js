
// ===== renderItemDetails =====
function renderItemDetails(id) {
    const product = getProduct(id);

    if (!product) {
        renderItemNotFound();
        return;
    }

    lastDetailId = id;
    const saved = wishlist.includes(product.id);

    app.innerHTML = `
        ${standardHeader("Item Details", "browse", `<button class="detail-heart ${saved ? "saved" : ""}" onclick="toggleWishlist('${product.id}')">${saved ? "♥️" : "♡"}</button>`)}
        <section class="detail-screen">
            <div class="detail-image-box">
                <img class="detail-img" src="${product.image}" alt="${product.name}">
            </div>

            <div class="detail-description">
                <div class="detail-name-price">
                    <h2>${product.name}</h2>
                    <span>${product.price}EGP/day</span>
                </div>
                <p>${product.desc}</p>
                <div class="detail-specs">
                    <span>Size: ${product.size}</span>
                    <span>Category: ${product.category}</span>
                </div>
            </div>

            <div class="availability">
                ${product.ownerId === savedAccount.id ? "Your Listing" : "Available for Rent"}
            </div>

            <a class="owner-card" href="#owner-unavailable" aria-label="View owner information">
                <span>Owned by:</span>
                <strong>${product.owner}</strong>
                <span class="owner-chevron" aria-hidden="true">→</span>
            </a>

            ${product.ownerId !== savedAccount.id ? `<button class="btn detail-rent" onclick="location.hash='#rent-${product.id}'">Rent Item</button>` : ""}
        </section>
    `;
}

// ===== goBackFromError =====
function goBackFromError() {
    const destination = getProduct(lastDetailId) ? `item-${lastDetailId}` : "browse";
    location.hash = destination;
}

// ===== renderItemNotFound =====
function renderItemNotFound() {
    app.innerHTML = `
        <section class="error-screen item-not-found-screen" aria-labelledby="error-title">
            <h1 id="error-title">Item Not Found</h1>
            <div class="error-illustration" aria-hidden="true">!</div>
            <p>The item you're looking for could not be found.</p>
            <button class="error-back-button" type="button" onclick="goBackFromError()">Go Back</button>
        </section>
    `;
}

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
                    <input name="name" type="text" placeholder="[enter full name]" required>
                </label>

                <label>
                    Email
                    <input name="email" type="email" placeholder="[enter email]" required>
                </label>

                <label>
                    Password
                    <input name="password" type="password" placeholder="[enter password]" minlength="6" required>
                </label>

                <button class="signup-button" type="submit">Create Account</button>
            </form>
        </section>
    `;
}

// ===== renderOwnerUnavailable =====
function renderOwnerUnavailable() {
    app.innerHTML = `
        <section class="error-screen owner-unavailable-screen" aria-labelledby="error-title">
            <h1 id="error-title">Owner Unavailable</h1>
            <div class="error-spacer" aria-hidden="true"></div>
            <p>The owner's information is unavailable at the moment.</p>
            <button class="error-back-button" type="button" onclick="goBackFromError()">Go Back</button>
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

    localStorage.setItem("outfitLoopAccount", JSON.stringify(savedAccount));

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
                <label>
                    Full name
                    <input name="name" value="${profileData.name}" required>
                </label>

                <label>
                    Email
                    <input name="email" type="email" value="${profileData.email}" required>
                </label>

                <label>
                    Bio
                    <input name="bio" value="${profileData.bio}">
                </label>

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

    if (!savedAccount) {
        showToast("Please create an account first!");
        return;
    }

    profileData = {
        name: form.elements.namedItem("name").value.trim(),
        email: form.elements.namedItem("email").value.trim(),
        bio: form.elements.namedItem("bio").value.trim()
    };

    savedAccount.name = profileData.name;
    savedAccount.email = profileData.email;

    localStorage.setItem("outfitLoopAccount", JSON.stringify(savedAccount));

    showToast("Profile updated!");
    render();
}

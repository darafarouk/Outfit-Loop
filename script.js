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
            <div class="detail-image-box"><img class="detail-img" src="${product.image}" alt="${product.name}"></div>
            <div class="detail-description">
                <div class="detail-name-price"><h2>${product.name}</h2><span>${product.price}EGP/day</span></div>
                <p>${product.desc}</p>
                <div class="detail-specs"><span>Size: ${product.size}</span><span>Category: ${product.category}</span></div>
            </div>
            <div class="availability">${product.ownerId === savedAccount.id ? "Your Listing" : "Available for Rent"}</div>
            <a class="owner-card" href="#owner-unavailable" aria-label="View owner information"><span>Owned by:</span><strong>${product.owner}</strong><span class="owner-chevron" aria-hidden="true">→</span></a>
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

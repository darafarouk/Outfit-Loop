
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


function setBrowseCategory(category) {
    browseCategory = category;
    filtersApplied = false;
    renderBrowse();
}

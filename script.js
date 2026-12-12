// ===== renderSorting =====
function renderSorting() {
    app.innerHTML = `
        ${standardHeader("Filters & Sorting", "browse")}
        <section class="sorting-screen">
            <div class="filter-group">
                <h2>Category:</h2>
                <div class="filter-options category-options">
                    ${["All", "Dresses", "Jackets", "Coats", "Tops"].map(value =>
                        `<button class="filter-option ${filters.category === value ? "selected" : ""}"
                        onclick="setFilter('category','${value}')">${value}</button>`
                    ).join("")}
                </div>
            </div>

            <div class="filter-group size-filter">
                <h2>Size:</h2>
                <div class="filter-options size-options">
                    ${["XS", "S", "M", "XL", "XXL", "All"].map(value =>
                        `<button class="filter-option ${filters.size === value ? "selected" : ""}"
                        onclick="setFilter('size','${value}')">${value}</button>`
                    ).join("")}
                </div>
            </div>

            <div class="price-filter">
                <label for="price-sort">Sort by price:</label>
                <select id="price-sort" onchange="setFilter('sort', this.value)">
                    <option value="low-high" ${filters.sort === "low-high" ? "selected" : ""}>Lowest to highest</option>
                    <option value="high-low" ${filters.sort === "high-low" ? "selected" : ""}>Highest to lowest</option>
                </select>

                <div class="filter-actions">
                    <button class="btn" onclick="applyFilters()">Apply filters</button>
                    <button class="clear-filter" onclick="clearFilters()">Clear filters</button>
                </div>
            </div>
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
    render();
}

// ===== clearFilters =====
function clearFilters() {
    filters = {
        category: "All",
        size: "All",
        sort: "low-high"
    };

    filtersApplied = false;
    browseCategory = "All";
    location.hash = "browse";
    render();
}

// ===== toggleWishlist =====
function toggleWishlist(id) {
    const isSaved = wishlist.includes(id);
    if (isSaved) wishlist = wishlist.filter(item => item !== id);
    else wishlist.push(id);
    document.querySelectorAll(`button.heart[onclick*="${id}"], button.detail-heart[onclick*="${id}"]`).forEach(button => {
        button.classList.toggle("saved", !isSaved);
          button.textContent = isSaved ? "♡" : "♥";
        button.setAttribute("aria-label", isSaved ? "Add to wishlist" : "Remove from wishlist");
    });
    if (location.hash === "#wishlist" && isSaved) {
        const scrollTop = window.scrollY || appShell.scrollTop;
        renderWishlist();
        window.scrollTo({ top: scrollTop, left: 0, behavior: "instant" });
    }
}

// ===== renderWishlist =====
function renderWishlist() {
    const saved = products.filter(product => wishlist.includes(product.id));
    app.innerHTML = `
        <section class="wishlist-screen">
            <div class="wishlist-panel">
                <h1>Your Wishlist:</h1>
                ${saved.length ? `<div class="wishlist-grid">${saved.map(productCard).join("")}</div>` : `<p class="empty-message">You haven't saved any outfits yet.</p><a class="btn" href="#browse">Browse Outfits</a>`}
            </div>
        </section>
    `;
}



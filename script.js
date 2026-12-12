function renderAddListing() {
    const existing = editingListingId ? myListings.find(item => String(item.id) === String(editingListingId)) : null;
    app.innerHTML = `
        <section class="add-listing-screen">
            <h1>${existing ? "Edit Listing" : "Add Listing"}</h1>
            <form class="listing-form" onsubmit="submitListing(event)">
                <input name="itemName" placeholder="Item name" value="${existing?.name || ""}" required>
                <input name="description" placeholder="Description" value="${existing?.desc || ""}" required>
                <select name="category" required>
                    <option value="" disabled ${existing ? "" : "selected"}>Category</option>
                    ${["Dresses", "Tops", "Jackets", "Coats", "Other"].map(c => `<option value="${c}" ${existing?.category === c ? "selected" : ""}>${c}</option>`).join("")}
                </select>
                <select name="size" required>
                    <option value="" disabled ${existing ? "" : "selected"}>Size</option>
                    ${["XS", "S", "M", "L", "XL", "XXL"].map(size => `<option value="${size}" ${existing?.size === size ? "selected" : ""}>${size}</option>`).join("")}
                </select>
                <input name="price" type="number" min="1" placeholder="Rental Price (EGP)" value="${existing?.price || ""}" required>
                <label for="listingImage">Upload your item photo</label>
                <input id="listingImage" name="image" type="file" accept="image/*" ${existing ? "" : "required"}>
                ${existing?.image ? `<img src="${existing.image}" alt="Current listing photo" style="width:120px;height:120px;object-fit:cover;border-radius:12px;">` : ""}
                <button class="btn listing-submit" type="submit">${existing ? "Save Changes" : "Add Listing"}</button>
            </form>
        </section>
    `;
}


// ===== submitListing =====
async function submitListing(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const existing = editingListingId ? myListings.find(item => String(item.id) === String(editingListingId)) : null;
    const imageFile = form.elements.namedItem("image").files[0];
    let image = existing?.image || "";

    if (imageFile) {
        image = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(new Error("Could not read this image."));
            reader.readAsDataURL(imageFile);
        });
    }

    const item = {
        id: editingListingId || `listing-${Date.now()}`,
        name: form.elements.namedItem("itemName").value.trim(),
        desc: form.elements.namedItem("description").value.trim(),
        category: form.elements.namedItem("category").value,
        size: form.elements.namedItem("size").value,
        price: Number(form.elements.namedItem("price").value),
        owner: profileData.name,
        ownerId: savedAccount.id,
        image
    };

    if (editingListingId) {
        products = products.map(product => String(product.id) === String(editingListingId) ? item : product);
        myListings = myListings.map(product => String(product.id) === String(editingListingId) ? item : product);
        editingListingId = null;
    } else {
        products.push(item);
        myListings.push(item);
    }
    location.hash = "my-listings";
}

// ===== renderMyListings =====
function renderMyListings() {
    app.innerHTML = `
        <section class="my-listings-screen">
            <div class="my-listings-heading">
                <div><span class="eyebrow">YOUR WARDROBE</span><h1>My Listings</h1></div>
                <a href="#add-listing" class="btn add-another-listing">+ Add Listing</a>
            </div>
            ${myListings.length ? myListings.map(item => `
                <article class="my-listing-card">
                    <div class="my-listing-image"><img src="${item.image}" alt="${item.name}"></div>
                    <div class="my-listing-info">
                        <span class="listing-label">YOUR LISTING</span>
                        <h2>${item.name}</h2>
                        <p class="listing-price">${item.price} <span>EGP / day</span></p>
                        <div class="listing-actions">
                            <button class="edit-listing" onclick="editListing('${item.id}')">Edit listing</button>
                            <button class="remove-listing" onclick="askRemoveListing('${item.id}')">Remove</button>
                        </div>
                    </div>
                </article>
            `).join("") : `<div class="my-listings-empty"><span aria-hidden="true"></span><h2>No listings yet</h2><p>Add your first item and make room for a new outfit story.</p><a href="#add-listing" class="btn">Add a listing</a></div>`}
            ${removeListingId ? `
                <div class="modal-backdrop">
                    <div class="modal-card">
                        <h2>Are you sure?</h2>
                        <div><button onclick="cancelRemoveListing()">cancel</button><button class="confirm-remove" onclick="confirmRemoveListing()">Remove</button></div>
                    </div>
                </div>
            ` : ""}
        </section>
    `;
}

// ===== editListing =====
function editListing(id) {
    editingListingId = id;
    location.hash = "add-listing";
}

// ===== askRemoveListing =====
function askRemoveListing(id) {
    removeListingId = id;
    renderMyListings();
}

// ===== cancelRemoveListing =====
function cancelRemoveListing() {
    removeListingId = null;
    renderMyListings();
}

// ===== confirmRemoveListing =====
function confirmRemoveListing() {
    const id = removeListingId;
    myListings = myListings.filter(item => String(item.id) !== String(id));
    products = products.filter(item => String(item.id) !== String(id));
    removeListingId = null;
    renderMyListings();
    showToast("Listing removed.");
}

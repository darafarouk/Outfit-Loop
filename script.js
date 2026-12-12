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
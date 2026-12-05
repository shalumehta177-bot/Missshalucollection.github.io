
/* ==================================
   MISS SHALU COLLECTION
   HOMEPAGE SLIDESHOW
================================== */

let currentSlide = 0;
let slideTimer = null;

// DISPLAY SELECTED SLIDE
function showSlide(index) {

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".slide-dot");

    if (slides.length === 0) {
        console.error("ERROR: No slideshow images found!");
        return;
    }

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });

    console.log("Current slide:", currentSlide + 1);
}

// AUTOMATIC SLIDESHOW
function startSlideshow() {

    clearInterval(slideTimer);

    slideTimer = setInterval(() => {

        showSlide(currentSlide + 1);

    }, 5000);
}

// NEXT / PREVIOUS BUTTONS
function changeSlide(direction) {

    showSlide(currentSlide + direction);

    startSlideshow();
}

// SLIDESHOW DOTS
function goToSlide(index) {

    showSlide(index);

    startSlideshow();
}

// INITIALIZE SLIDESHOW
document.addEventListener("DOMContentLoaded", () => {

    console.log("MISS SHALU COLLECTION SLIDESHOW STARTED");

    showSlide(0);

    startSlideshow();

});


/* ==================================
   MISS SHALU COLLECTION
   ADMIN PANEL
================================== */

// TEMPORARY DEMO PASSWORD
const ADMIN_PASSWORD = "Shalu@123";

// OPEN ADMIN PANEL
function openAdmin() {

    const modal = document.getElementById("adminModal");

    if (!modal) {
        console.error("Admin modal not found!");
        return;
    }

    modal.classList.add("open");
}

// CLOSE ADMIN PANEL
function closeAdmin() {

    document.getElementById("adminModal")
        .classList.remove("open");
}

// ADMIN LOGIN
function loginAdmin() {

    const passwordInput =
        document.getElementById("adminPassword");

    const adminLogin =
        document.getElementById("adminLogin");

    const adminDashboard =
        document.getElementById("adminDashboard");

    if (!passwordInput || !adminLogin || !adminDashboard) {
        console.error("Admin login elements not found!");
        return;
    }

    const enteredPassword = passwordInput.value;

    if (enteredPassword === ADMIN_PASSWORD) {

        adminLogin.hidden = true;

        adminDashboard.hidden = false;

        passwordInput.value = "";

        alert("Welcome to MISS SHALU COLLECTION Admin Panel!");

    } else {

        alert("Incorrect Admin Password! Please try again.");

        passwordInput.value = "";

        passwordInput.focus();
    }
}

// ADMIN LOGOUT
function logoutAdmin() {

    const adminLogin =
        document.getElementById("adminLogin");

    const adminDashboard =
        document.getElementById("adminDashboard");

    const passwordInput =
        document.getElementById("adminPassword");

    adminDashboard.hidden = true;

    adminLogin.hidden = false;

    passwordInput.value = "";

    alert("You have successfully logged out.");
}

console.log("MISS SHALU COLLECTION ADMIN PANEL LOADED");



/* =========================================
   MISS SHALU COLLECTION
   PRODUCT MANAGEMENT SYSTEM
   ADD / DISPLAY / DELETE PRODUCTS
========================================= */

const PRODUCT_STORAGE_KEY = "missShaluProducts";

// LOAD SAVED PRODUCTS
let products = [];

try {
    products = JSON.parse(
        localStorage.getItem(PRODUCT_STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(products)) products = [];

} catch (error) {
    console.error("Could not load products:", error);
    products = [];
}

// SAVE PRODUCTS
function saveProducts() {
    try {
        localStorage.setItem(
            PRODUCT_STORAGE_KEY,
            JSON.stringify(products)
        );

        return true;

    } catch (error) {
        console.error("Product storage error:", error);

        alert(
            "Storage is full! Please use smaller product images."
        );

        return false;
    }
}

// READ UPLOADED IMAGE
function readProductImage(file) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);

        reader.onerror = () => reject(
            new Error("Unable to read image: " + file.name)
        );

        reader.readAsDataURL(file);
    });
}

// CREATE PRODUCT CARD
function createProductCard(product) {

    const card = document.createElement("div");
    card.className = "product-card";

    const photo = document.createElement("div");
    photo.className = "product-photo";

    const img = document.createElement("img");
    img.src = product.images[0];
    img.alt = product.name;

    photo.appendChild(img);

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("p");
    category.className = "category-label";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = "₹" + product.price;

    const view = document.createElement("button");
    view.className = "view-product";
    view.textContent = "VIEW PRODUCT";

    view.addEventListener("click", () => {
        if (typeof openProduct === "function") {
            openProduct(product.id);
        } else {
            alert("Product details feature will be added next.");
        }
    });

    info.append(category, name, price, view);
    card.append(photo, info);

    return card;
}

// DISPLAY PRODUCTS ON HOMEPAGE
function renderProducts() {

    const grid = document.getElementById("productGrid");

    if (!grid) return;

    grid.replaceChildren();

    if (products.length === 0) {

        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "Our new collection is coming soon.";

        grid.appendChild(message);
        return;
    }

    products.forEach(product => {
        grid.appendChild(createProductCard(product));
    });
}


/* =========================================
   ADMIN PRODUCT MANAGEMENT
   EDIT AND DELETE PRODUCTS
========================================= */

function editProduct(productId) {

    const product = products.find(
        p => p.id === productId
    );

    if (!product) {
        alert("Product not found!");
        return;
    }

    // EDIT PRODUCT NAME
    const name = prompt(
        "Enter Product Name:",
        product.name
    );

    if (name === null) return;

    // EDIT PRICE
    const price = prompt(
        "Enter Product Price:",
        product.price
    );

    if (price === null) return;

    // EDIT CATEGORY
    const category = prompt(
        "Enter Product Category:",
        product.category
    );

    if (category === null) return;

    // EDIT COLOURS
    const colours = prompt(
        "Enter Colours separated by commas:",
        product.colours.join(", ")
    );

    if (colours === null) return;

    // EDIT SIZES
    const sizes = prompt(
        "Enter Sizes separated by commas:",
        product.sizes.join(", ")
    );

    if (sizes === null) return;

    // EDIT DESCRIPTION
    const description = prompt(
        "Enter Product Description:",
        product.description
    );

    if (description === null) return;

    const updatedPrice = Number(price);

    if (
        !name.trim() ||
        !Number.isFinite(updatedPrice) ||
        updatedPrice < 0 ||
        !colours.trim() ||
        !sizes.trim()
    ) {
        alert("Please enter valid product information.");
        return;
    }

    // KEEP OLD DATA FOR ROLLBACK
    const oldProduct = { ...product };

    product.name = name.trim();
    product.price = updatedPrice;
    product.category = category.trim();

    product.colours = colours
        .split(",")
        .map(value => value.trim())
        .filter(Boolean);

    product.sizes = sizes
        .split(",")
        .map(value => value.trim())
        .filter(Boolean);

    product.description = description.trim();

    // SAVE UPDATED PRODUCT
    if (!saveProducts()) {
        Object.assign(product, oldProduct);
        return;
    }

    renderProducts();
    renderAdminProducts();

    alert("Product updated successfully!");
}



/* =========================================
   ADMIN PRODUCT MANAGEMENT
   EDIT AND DELETE PRODUCTS
========================================= */

function editProduct(productId) {

    const product = products.find(
        p => p.id === productId
    );

    if (!product) {
        alert("Product not found!");
        return;
    }

    // EDIT PRODUCT NAME
    const name = prompt(
        "Enter Product Name:",
        product.name
    );

    if (name === null) return;

    // EDIT PRICE
    const price = prompt(
        "Enter Product Price:",
        product.price
    );

    if (price === null) return;

    // EDIT CATEGORY
    const category = prompt(
        "Enter Product Category:",
        product.category
    );

    if (category === null) return;

    // EDIT COLOURS
    const colours = prompt(
        "Enter Colours separated by commas:",
        product.colours.join(", ")
    );

    if (colours === null) return;

    // EDIT SIZES
    const sizes = prompt(
        "Enter Sizes separated by commas:",
        product.sizes.join(", ")
    );

    if (sizes === null) return;

    // EDIT DESCRIPTION
    const description = prompt(
        "Enter Product Description:",
        product.description
    );

    if (description === null) return;

    const updatedPrice = Number(price);

    if (
        !name.trim() ||
        !Number.isFinite(updatedPrice) ||
        updatedPrice < 0 ||
        !colours.trim() ||
        !sizes.trim()
    ) {
        alert("Please enter valid product information.");
        return;
    }

    // KEEP OLD DATA FOR ROLLBACK
    const oldProduct = { ...product };

    product.name = name.trim();
    product.price = updatedPrice;
    product.category = category.trim();

    product.colours = colours
        .split(",")
        .map(value => value.trim())
        .filter(Boolean);

    product.sizes = sizes
        .split(",")
        .map(value => value.trim())
        .filter(Boolean);

    product.description = description.trim();

    // SAVE UPDATED PRODUCT
    if (!saveProducts()) {
        Object.assign(product, oldProduct);
        return;
    }

    renderProducts();
    renderAdminProducts();

    alert("Product updated successfully!");
}


// DISPLAY ADMIN PRODUCTS
function renderAdminProducts() {

    const list = document.getElementById("adminProductList");

    if (!list) return;

    list.replaceChildren();

    if (products.length === 0) {
        list.textContent = "No products added yet.";
        return;
    }

    products.forEach(product => {

        const item = document.createElement("div");
        item.className = "admin-product";

        const img = document.createElement("img");
        img.src = product.images[0];
        img.alt = product.name;

        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "₹" + product.price;

        const category = document.createElement("p");
        category.textContent = product.category;

        details.append(name, price, category);

        // EDIT BUTTON
        const edit = document.createElement("button");
        edit.textContent = "EDIT";

        edit.addEventListener("click", () => {
            editProduct(product.id);
        });

        // DELETE BUTTON
        const remove = document.createElement("button");
        remove.textContent = "DELETE";

        remove.addEventListener("click", () => {

            const confirmed = confirm(
                "Are you sure you want to delete " +
                product.name + "?"
            );

            if (!confirmed) return;

            const oldProducts = [...products];

            products = products.filter(
                p => p.id !== product.id
            );

            if (saveProducts()) {

                renderProducts();
                renderAdminProducts();

                alert("Product deleted successfully!");

            } else {

                products = oldProducts;
            }
        });

        item.append(img, details, edit, remove);

        list.appendChild(item);
    });
}

// ADD NEW PRODUCT FORM
document.addEventListener("DOMContentLoaded", () => {

    const productForm =
        document.getElementById("productForm");

    // DISPLAY EXISTING PRODUCTS
    renderProducts();
    renderAdminProducts();

    if (!productForm) {
        console.error("Product form not found!");
        return;
    }

    productForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const name =
            document.getElementById("newName").value.trim();

        const price =
            Number(document.getElementById("newPrice").value);

        const category =
            document.getElementById("newCategory").value;

        const colours =
            document.getElementById("newColours").value
                .split(",")
                .map(value => value.trim())
                .filter(Boolean);

        const sizes =
            document.getElementById("newSizes").value
                .split(",")
                .map(value => value.trim())
                .filter(Boolean);

        const description =
            document.getElementById("newDescription").value.trim();

        const imageInput =
            document.getElementById("newImages");

        const files = Array.from(imageInput.files);

        // VALIDATION
        if (!name || !Number.isFinite(price) || price < 0 ||
            !colours.length || !sizes.length || !files.length) {

            alert("Please fill all required product details.");
            return;
        }

        // KEEP LOCAL STORAGE SIZE UNDER CONTROL
        if (files.some(file => file.size > 500 * 1024)) {
            alert(
                "Please use images smaller than 500 KB each."
            );
            return;
        }

        try {

            const imageData = await Promise.all(
                files.map(readProductImage)
            );

           const newProduct = {

    id: Date.now().toString(),

    name: name,

    price: price,

    discount: Math.min(100, Math.max(0, Number(document.getElementById("newDiscount").value) || 0)),

    category: category,

    colours: colours,

    sizes: sizes,

    description: description,

    images: imageData

};

            products.push(newProduct);

            if (!saveProducts()) {
                products.pop();
                return;
            }

            renderProducts();

renderAdminProducts();

productForm.reset();

document.getElementById("newDiscount").value = 0;

alert("Product added successfully!");

        } catch (error) {

            console.error(error);

            alert("Unable to add product. Please try again.");

        }

    });

});

console.log("MISS SHALU PRODUCT MANAGEMENT LOADED");


/* =========================================
   MISS SHALU COLLECTION
   PRODUCT DETAILS & SHOPPING SYSTEM
========================================= */

// CURRENT PRODUCT
let selectedProduct = null;

// CUSTOMER SELECTIONS
let selectedColour = "";
let selectedSize = "";
let selectedQuantity = 1;
let selectedImageIndex = 0;


// OPEN PRODUCT DETAILS
function openProduct(productId) {

    selectedProduct = products.find(
        p => String(p.id) === String(productId)
    );

    if (!selectedProduct) {
        alert("Product not found!");
        return;
    }

    selectedColour = "";
    selectedSize = "";
    selectedQuantity = 1;
    selectedImageIndex = 0;

    const modal = document.getElementById("productModal");

    if (!modal) {
        console.error("Product modal not found!");
        return;
    }

    // PRODUCT INFORMATION
    document.getElementById("detailCategory").textContent =
        selectedProduct.category;

    document.getElementById("detailName").textContent =
        selectedProduct.name;

    document.getElementById("detailPrice").textContent =
        "₹" + selectedProduct.price;

    document.getElementById("detailDescription").textContent =
        selectedProduct.description || "";

    document.getElementById("quantity").textContent = "1";

    // MAIN IMAGE
    const mainImage = document.getElementById("mainImage");

    mainImage.src = selectedProduct.images[0];
    mainImage.alt = selectedProduct.name;

    // IMAGE THUMBNAILS
    const thumbnails =
        document.getElementById("galleryThumbnails");

    thumbnails.replaceChildren();

    selectedProduct.images.forEach((image, index) => {

        const thumbnail = document.createElement("img");

        thumbnail.src = image;
        thumbnail.alt = "Product image " + (index + 1);

        thumbnail.className =
            index === 0 ? "active-thumbnail" : "";

        thumbnail.addEventListener("click", () => {
            changeProductImage(index);
        });

        thumbnails.appendChild(thumbnail);
    });

    // COLOUR OPTIONS
    const colourContainer =
        document.getElementById("colourOptions");

    colourContainer.replaceChildren();

    selectedProduct.colours.forEach(colour => {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = colour;
        button.className = "option-btn";

        button.addEventListener("click", () => {
            selectColour(colour);
        });

        colourContainer.appendChild(button);
    });

    // SIZE OPTIONS
    const sizeContainer =
        document.getElementById("sizeOptions");

    sizeContainer.replaceChildren();

    selectedProduct.sizes.forEach(size => {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = size;
        button.className = "option-btn";

        button.addEventListener("click", () => {
            selectSize(size);
        });

        sizeContainer.appendChild(button);
    });

    updateSelectionInfo();

    modal.classList.add("open");
}


// CLOSE PRODUCT DETAILS
function closeProduct() {

    document.getElementById("productModal")
        .classList.remove("open");

    selectedProduct = null;
}


// CHANGE MAIN PRODUCT IMAGE
function changeProductImage(index) {

    if (!selectedProduct) return;

    if (
        index < 0 ||
        index >= selectedProduct.images.length
    ) return;

    selectedImageIndex = index;

    document.getElementById("mainImage").src =
        selectedProduct.images[index];

    const thumbnails =
        document.querySelectorAll("#galleryThumbnails img");

    thumbnails.forEach((thumbnail, i) => {

        thumbnail.classList.toggle(
            "active-thumbnail",
            i === index
        );

    });
}


// SELECT COLOUR
function selectColour(colour) {

    selectedColour = colour;

    document.querySelectorAll(
        "#colourOptions .option-btn"
    ).forEach(button => {

        button.classList.toggle(
            "selected",
            button.textContent === colour
        );

    });

    updateSelectionInfo();
}


// SELECT SIZE
function selectSize(size) {

    selectedSize = size;

    document.querySelectorAll(
        "#sizeOptions .option-btn"
    ).forEach(button => {

        button.classList.toggle(
            "selected",
            button.textContent === size
        );

    });

    updateSelectionInfo();
}


// UPDATE CUSTOMER SELECTION
function updateSelectionInfo() {

    const info = document.getElementById("selectionInfo");

    if (!info) return;

    info.textContent =
        "Colour: " + (selectedColour || "Not selected") +
        " | Size: " + (selectedSize || "Not selected");
}


// CHANGE QUANTITY
function changeQuantity(amount) {

    selectedQuantity = Math.max(
        1,
        selectedQuantity + amount
    );

    document.getElementById("quantity").textContent =
        selectedQuantity;
}


// WHATSAPP BUSINESS NUMBER
// REPLACE WITH YOUR REAL NUMBER
const WHATSAPP_NUMBER = "919155315557";


// ORDER PRODUCT ON WHATSAPP
function orderWhatsApp() {

    if (!selectedProduct) {
        alert("Please select a product!");
        return;
    }

    if (!selectedColour || !selectedSize) {

        alert("Please select both colour and size.");

        return;
    }

    const total =
        selectedProduct.price * selectedQuantity;

    const message =
        "Hello MISS SHALU COLLECTION!\n\n" +
        "I would like to order:\n\n" +
        "Product: " + selectedProduct.name + "\n" +
        "Price: ₹" + selectedProduct.price + "\n" +
        "Colour: " + selectedColour + "\n" +
        "Size: " + selectedSize + "\n" +
        "Quantity: " + selectedQuantity + "\n" +
        "Total: ₹" + total + "\n\n" +
        "Please confirm my order.";

    const url =
        "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}


// FACEBOOK SHARE
function shareFacebook() {

    if (!selectedProduct) return;

    const pageURL = window.location.href;

    const url =
        "https://www.facebook.com/sharer/sharer.php?u=" +
        encodeURIComponent(pageURL);

    window.open(url, "_blank");
}


// WHATSAPP SHARE
function shareWhatsApp() {

    if (!selectedProduct) return;

    const message =
        "Check out " + selectedProduct.name +
        " at MISS SHALU COLLECTION!\n" +
        "Price: ₹" + selectedProduct.price +
        "\n" + window.location.href;

    const url =
        "https://wa.me/?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");
}


// INSTAGRAM SHARE
function shareInstagram() {

    window.open(
        "https://www.instagram.com/",
        "_blank"
    );
}

console.log("PRODUCT SHOPPING SYSTEM LOADED");

function getDiscountedPrice(product) {
    const price = Number(product.price) || 0;
    const discount = Math.min(100, Math.max(0, Number(product.discount) || 0));

    return Math.round(price - (price * discount / 100));
}

function getProductPriceHTML(product) {
    const discount = Number(product.discount) || 0;
    const finalPrice = getDiscountedPrice(product);

    if (discount > 0) {
        return `
            <span class="original-price">₹${product.price}</span>
            <span class="discounted-price">₹${finalPrice}</span>
            <span class="discount-badge">${discount}% OFF</span>
        `;
    }

    return `<span class="discounted-price">₹${product.price}</span>`;
}

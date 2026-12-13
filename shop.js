
/* =====================================================
   JAHNAVI ENTERPRISES
   INDUSTRIAL SHOP — JAVASCRIPT
   ===================================================== */

const WHATSAPP_NUMBER = "919609609020";


/* =====================================================
   01. PRODUCT CATALOGUE

   These are starter listings based on the company
   catalogue. Replace names, descriptions and photos
   when the final product range is confirmed.

   Keep prices as "Price on request" until real prices
   and order details are approved.
   ===================================================== */

const products = [

    {
        id: "JE-PE-001",
        name: "Precision Machined Components",
        category: "Precision Engineering",
        description:
            "CNC-machined parts, jigs, fixtures, industrial bushes, shafts and precision spacers.",
        image: "../images/01-precision-engineering-components.jpg"
    },

    {
        id: "JE-IF-002",
        name: "Industrial Frames & Platforms",
        category: "Industrial Fabrication",
        description:
            "Machine frames, industrial platforms, OEM assemblies and structural fabrication.",
        image: "../images/02-industrial-fabrication.jpg"
    },

    {
        id: "JE-EP-003",
        name: "Electrical Panel Enclosures",
        category: "Electrical Panels",
        description:
            "Electrical panel boxes, distribution boards, control panels, junction boxes and outdoor enclosures.",
        image: "../images/03-electrical-panel-solutions.jpg"
    },

    {
        id: "JE-MC-004",
        name: "Gears, Sprockets & Shafts",
        category: "Machine Components",
        description:
            "Industrial gears, sprockets, shafts, pins, CNC components and machine parts.",
        image: "../images/04-machine-components.jpg"
    },

    {
        id: "JE-CP-005",
        name: "Custom Engineered Parts",
        category: "Custom Parts",
        description:
            "Bespoke components, prototypes, specialised parts and application-specific assemblies.",
        image: "../images/05-custom-parts.jpg"
    },

    {
        id: "JE-LC-006",
        name: "Laser-cut Plates & Components",
        category: "Laser Cutting",
        description:
            "Laser-cut parts, sheet-metal components, precision-cut plates and custom panels.",
        image: "../images/06-laser-cut-components.jpg"
    },

    {
        id: "JE-LE-007",
        name: "Industrial Laundry Equipment",
        category: "Laundry Equipment",
        description:
            "Industrial washers, stack washer-dryers, tumble dryers, extractors and laundry solutions.",
        image: "../images/07-industrial-laundry-equipment.jpg"
    },

    {
        id: "JE-HF-008",
        name: "Heavy Fabrication Structures",
        category: "Heavy Fabrication",
        description:
            "Heavy structures, industrial tanks, hoppers, pressure vessels, platforms, stairs and pipe spools.",
        image: "../images/08-heavy-fabrications.jpg"
    },

    {
        id: "JE-LPG-009",
        name: "LPG Bottling & Automation Equipment",
        category: "LPG & Automation",
        description:
            "Specialised LPG bottling equipment and automation solutions. Share your plant and process requirements for a technical discussion.",
        image: "lpgandautomation.jpeg"
    }

];


/* =====================================================
   02. DOM ELEMENTS
   ===================================================== */

const productGrid = document.getElementById("product-grid");
const productSearch = document.getElementById("product-search");
const productSort = document.getElementById("product-sort");
const categoryFilters = document.getElementById("category-filters");
const productCount = document.getElementById("product-count");
const noResults = document.getElementById("no-results");

const openCartButton = document.getElementById("open-cart");
const closeCartButton = document.getElementById("close-cart");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartDrawer = document.getElementById("cart-drawer");

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const quoteForm = document.getElementById("quote-form");
const sendQuoteButton = document.getElementById("send-quote");


/* =====================================================
   03. STORE STATE
   ===================================================== */

let activeCategory = "all";
let searchTerm = "";

const basket = new Map();


/* =====================================================
   04. SAFE TEXT OUTPUT
   ===================================================== */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


/* =====================================================
   05. PRODUCT IMAGE / VISUAL
   ===================================================== */

function getProductVisual(product) {

    if (product.image) {

        return `
            <div class="store-product-media">

                <img
                    src="${product.image}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >

                <span class="store-product-badge">
                    MADE TO ORDER
                </span>

                <span class="store-product-code">
                    ${escapeHTML(product.id)}
                </span>

            </div>
        `;

    }

    return `
        <div class="store-product-media">

            <div class="store-product-visual">
                <strong>LPG</strong>
                <span>BOTTLING / AUTOMATION</span>
            </div>

            <span class="store-product-badge">
                SPECIALIST ENQUIRY
            </span>

            <span class="store-product-code">
                ${escapeHTML(product.id)}
            </span>

        </div>
    `;

}


/* =====================================================
   06. FILTER AND SORT PRODUCTS
   ===================================================== */

function getVisibleProducts() {

    let visibleProducts = products.filter(product => {

        const matchesCategory =
            activeCategory === "all" ||
            product.category === activeCategory;

        const searchableText = [
            product.name,
            product.category,
            product.description,
            product.id
        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(searchTerm);

        return matchesCategory && matchesSearch;

    });


    if (productSort.value === "name-asc") {

        visibleProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    }

    if (productSort.value === "name-desc") {

        visibleProducts.sort((a, b) =>
            b.name.localeCompare(a.name)
        );

    }

    return visibleProducts;

}


/* =====================================================
   07. RENDER PRODUCT CARDS
   ===================================================== */

function renderProducts() {

    const visibleProducts = getVisibleProducts();

    productCount.textContent =
        `Showing ${visibleProducts.length} of ${products.length} products`;

    noResults.hidden = visibleProducts.length !== 0;

    productGrid.innerHTML = visibleProducts.map(product => {

        return `
            <article class="store-product-card">

                ${getProductVisual(product)}

                <div class="store-product-content">

                    <span class="store-product-category">
                        ${escapeHTML(product.category)}
                    </span>

                    <h3>
                        ${escapeHTML(product.name)}
                    </h3>

                    <p>
                        ${escapeHTML(product.description)}
                    </p>

                    <div class="store-product-meta">
                        <strong>Price on request</strong>
                        <span>Made to order</span>
                    </div>

                    <button
                        type="button"
                        class="store-add-button"
                        data-add="${escapeHTML(product.id)}"
                    >
                        Add to enquiry basket
                        <span>＋</span>
                    </button>

                </div>

            </article>
        `;

    }).join("");

}


/* =====================================================
   08. SEARCH
   ===================================================== */

productSearch.addEventListener("input", event => {

    searchTerm = event.target.value.trim().toLowerCase();

    renderProducts();

});


/* =====================================================
   09. SORTING
   ===================================================== */

productSort.addEventListener("change", () => {

    renderProducts();

});


/* =====================================================
   10. CATEGORY FILTERS
   ===================================================== */

categoryFilters.addEventListener("click", event => {

    const filterButton = event.target.closest("[data-category]");

    if (!filterButton) {
        return;
    }

    activeCategory = filterButton.dataset.category;

    categoryFilters
        .querySelectorAll(".store-filter")
        .forEach(button => {
            button.classList.toggle(
                "active",
                button === filterButton
            );
        });

    renderProducts();

});


/* =====================================================
   11. ADD PRODUCTS TO ENQUIRY BASKET
   ===================================================== */

productGrid.addEventListener("click", event => {

    const addButton = event.target.closest("[data-add]");

    if (!addButton) {
        return;
    }

    const productId = addButton.dataset.add;

    const existingQuantity = basket.get(productId) || 0;

    basket.set(productId, existingQuantity + 1);

    renderBasket();
    openBasket();

});


/* =====================================================
   12. BASKET CONTENT
   ===================================================== */

function getBasketProducts() {

    return products.filter(product =>
        basket.has(product.id)
    );

}


function getBasketQuantity() {

    let total = 0;

    basket.forEach(quantity => {
        total += quantity;
    });

    return total;

}


/* =====================================================
   13. RENDER BASKET
   ===================================================== */

function renderBasket() {

    const selectedProducts = getBasketProducts();
    const totalItems = getBasketQuantity();

    cartCount.textContent = totalItems;

    sendQuoteButton.disabled = totalItems === 0;


    if (selectedProducts.length === 0) {

        cartItems.innerHTML = `
            <div class="store-cart-empty">

                <span class="store-empty-icon">＋</span>

                <h3>Your basket is empty.</h3>

                <p>
                    Add products from the catalogue to start an enquiry.
                </p>

            </div>
        `;

        return;

    }


    cartItems.innerHTML = selectedProducts.map(product => {

        const quantity = basket.get(product.id);

        const imageMarkup = product.image
            ? `<img src="${product.image}" alt="">`
            : `<div class="store-cart-placeholder">LPG</div>`;

        return `
            <div class="store-cart-row">

                ${imageMarkup}

                <div>

                    <h4>${escapeHTML(product.name)}</h4>

                    <small>${escapeHTML(product.id)}</small>

                    <small>Price on request</small>

                    <div class="store-cart-actions">

                        <button
                            type="button"
                            data-cart-action="decrease"
                            data-id="${escapeHTML(product.id)}"
                            aria-label="Decrease quantity"
                        >−</button>

                        <span>${quantity}</span>

                        <button
                            type="button"
                            data-cart-action="increase"
                            data-id="${escapeHTML(product.id)}"
                            aria-label="Increase quantity"
                        >+</button>

                    </div>

                </div>

                <button
                    type="button"
                    class="store-cart-remove"
                    data-cart-action="remove"
                    data-id="${escapeHTML(product.id)}"
                    aria-label="Remove product"
                >×</button>

            </div>
        `;

    }).join("");

}


/* =====================================================
   14. CHANGE BASKET QUANTITIES
   ===================================================== */

cartItems.addEventListener("click", event => {

    const actionButton = event.target.closest("[data-cart-action]");

    if (!actionButton) {
        return;
    }

    const productId = actionButton.dataset.id;
    const action = actionButton.dataset.cartAction;

    const currentQuantity = basket.get(productId) || 0;


    if (action === "increase") {

        basket.set(productId, currentQuantity + 1);

    } else if (action === "decrease") {

        if (currentQuantity <= 1) {
            basket.delete(productId);
        } else {
            basket.set(productId, currentQuantity - 1);
        }

    } else if (action === "remove") {

        basket.delete(productId);

    }

    renderBasket();

});


/* =====================================================
   15. OPEN AND CLOSE BASKET
   ===================================================== */

function openBasket() {

    cartDrawer.hidden = false;
    cartBackdrop.hidden = false;

    cartDrawer.setAttribute("aria-hidden", "false");
    openCartButton.setAttribute("aria-expanded", "true");

    document.body.classList.add("store-cart-open");

    closeCartButton.focus();

}


function closeBasket() {

    cartDrawer.hidden = true;
    cartBackdrop.hidden = true;

    cartDrawer.setAttribute("aria-hidden", "true");
    openCartButton.setAttribute("aria-expanded", "false");

    document.body.classList.remove("store-cart-open");

    openCartButton.focus();

}


openCartButton.addEventListener("click", openBasket);
closeCartButton.addEventListener("click", closeBasket);
cartBackdrop.addEventListener("click", closeBasket);


document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !cartDrawer.hidden) {
        closeBasket();
    }

});


/* =====================================================
   16. SEND QUOTATION REQUEST TO WHATSAPP
   ===================================================== */

quoteForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!quoteForm.reportValidity()) {
        return;
    }

    if (basket.size === 0) {
        alert("Please add at least one product to your enquiry basket.");
        return;
    }

    const formData = new FormData(quoteForm);

    const customerName =
        String(formData.get("customerName") || "").trim();

    const companyName =
        String(formData.get("companyName") || "").trim();

    const customerPhone =
        String(formData.get("customerPhone") || "").trim();

    const customerEmail =
        String(formData.get("customerEmail") || "").trim();

    const customerLocation =
        String(formData.get("customerLocation") || "").trim();

    const customerNotes =
        String(formData.get("customerNotes") || "").trim();


    const selectedProducts = getBasketProducts();

    const productLines = selectedProducts.map(product => {

        const quantity = basket.get(product.id);

        return (
            `${product.name} (${product.id}) — Quantity: ${quantity}`
        );

    });


    const whatsappMessage = [

        "Hello Jahnavi Enterprises!",

        "",

        "I would like to enquire about the following products:",

        "",

        ...productLines,

        "",

        "CUSTOMER DETAILS",

        "Name: " + customerName,

        "Company: " + (companyName || "Not provided"),

        "Phone: " + customerPhone,

        "Email: " + (customerEmail || "Not provided"),

        "Location: " + (customerLocation || "Not provided"),

        "",

        "ADDITIONAL REQUIREMENTS",

        customerNotes || "I would like to discuss specifications and pricing.",

        "",

        "Please share the pricing, specifications and availability.",

        "Thank you."

    ].join("\n");


    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(whatsappMessage);


    // Open WhatsApp in a new tab with the enquiry prepared.
    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});


/* =====================================================
   17. FOOTER YEAR
   ===================================================== */

const storeYear = document.getElementById("store-year");

if (storeYear) {
    storeYear.textContent = new Date().getFullYear();
}


/* =====================================================
   18. INITIALISE SHOP
   ===================================================== */

renderProducts();
renderBasket();

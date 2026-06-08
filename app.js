const products = [
    {
        id: "plaquettes-premium",
        name: "Plaquettes de frein premium",
        category: "freinage",
        price: 59.9,
        image: "image/frein.png",
        description: "Freinage silencieux, performance renforcée et montage compatible multi-marques."
    },
    {
        id: "kit-courroie",
        name: "Kit courroie de distribution",
        category: "moteur",
        price: 129.9,
        image: "image/courroie.png",
        description: "Kit complet avec galets pour entretien moteur préventif."
    },
    {
        id: "filtre-huile",
        name: "Pack filtres entretien",
        category: "entretien",
        price: 34.9,
        image: "image/reparation.png",
        description: "Filtres huile, air et habitacle pour révision complète."
    },
    {
        id: "huile-5w30",
        name: "Huile moteur 5W30",
        category: "entretien",
        price: 44.9,
        image: "image/garage.png",
        description: "Bidon 5L synthétique pour moteurs essence et diesel récents."
    },
    {
        id: "diagnostic-obd",
        name: "Diagnostic électronique OBD",
        category: "diagnostic",
        price: 49.9,
        image: "image/hero.png",
        description: "Lecture défauts, effacement codes et rapport atelier."
    },
    {
        id: "disques-sport",
        name: "Disques de frein sport",
        category: "freinage",
        price: 89.9,
        image: "image/frein.png",
        description: "Disques ventilés haute résistance pour conduite intensive."
    }
];

const deliveryPrices = {
    standard: 6.9,
    express: 14.9,
    pickup: 0
};

const cart = JSON.parse(localStorage.getItem("mikeAutoCart") || "[]");
const productGrid = document.getElementById("product-grid");
const categoryFilter = document.getElementById("category-filter");
const cartButton = document.getElementById("cart-float-button");
const cartPanel = document.getElementById("cart-panel");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartDelivery = document.getElementById("cart-delivery");
const cartTotal = document.getElementById("cart-total");
const deliveryMethod = document.getElementById("delivery-method");
const checkoutForm = document.getElementById("checkout-form");
const checkoutMessage = document.getElementById("checkout-message");
const authModal = document.getElementById("auth-modal");
const authMessage = document.getElementById("auth-message");

function formatPrice(value) {
    return new Intl.NumberFormat("fr-BE", { style: "currency", currency: "EUR" }).format(value);
}

function saveCart() {
    localStorage.setItem("mikeAutoCart", JSON.stringify(cart));
}

function renderProducts(category = "all") {
    const visibleProducts = category === "all" ? products : products.filter(product => product.category === category);

    productGrid.innerHTML = visibleProducts.map(product => `
        <article class="modern-card product-card">
            <div class="card-img-wrapper">
                <img src="${product.image}" alt="${product.name}">
                <span class="product-badge">${product.category}</span>
            </div>
            <div class="card-body">
                <h3>${product.name}</h3>
                <p class="specs">${product.description}</p>
                <div class="card-footer">
                    <span class="price">${formatPrice(product.price)}</span>
                    <button class="btn-card" type="button" data-add-to-cart="${product.id}">Ajouter</button>
                </div>
            </div>
        </article>
    `).join("");
}

function getDeliveryPrice() {
    return deliveryPrices[deliveryMethod?.value || "standard"];
}

function renderCart() {
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const delivery = getDeliveryPrice();

    cartCount.textContent = itemCount;
    cartSubtotal.textContent = formatPrice(subtotal);
    cartDelivery.textContent = formatPrice(delivery);
    cartTotal.textContent = formatPrice(subtotal + delivery);

    if (!cart.length) {
        cartItems.innerHTML = "<p class=\"empty-cart\">Votre panier est vide.</p>";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div>
                <h3>${item.name}</h3>
                <p>${formatPrice(item.price)}</p>
                <div class="quantity-controls">
                    <button type="button" data-decrease="${item.id}">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" data-increase="${item.id}">+</button>
                </div>
            </div>
            <button class="remove-item" type="button" data-remove="${item.id}" aria-label="Retirer ${item.name}">×</button>
        </div>
    `).join("");
}

function addToCart(productId) {
    const product = products.find(item => item.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    renderCart();
    cartPanel.classList.add("open");
    cartPanel.setAttribute("aria-hidden", "false");
}

function updateQuantity(productId, amount) {
    const item = cart.find(cartItem => cartItem.id === productId);
    if (!item) {
        return;
    }

    item.quantity += amount;
    if (item.quantity <= 0) {
        cart.splice(cart.indexOf(item), 1);
    }

    saveCart();
    renderCart();
}

function removeItem(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex >= 0) {
        cart.splice(itemIndex, 1);
        saveCart();
        renderCart();
    }
}

function openAuthModal() {
    authModal.classList.add("open");
    authModal.setAttribute("aria-hidden", "false");
}

function closeAuthModal() {
    authModal.classList.remove("open");
    authModal.setAttribute("aria-hidden", "true");
}

function setAuthMessage(message) {
    authMessage.textContent = message;
}

function updateAuthButton() {
    const savedUser = JSON.parse(localStorage.getItem("mikeAutoUser") || "null");
    document.querySelectorAll(".auth-open-btn[data-auth-open]").forEach(button => {
        button.textContent = savedUser ? `Bonjour ${savedUser.name}` : "Connexion";
    });
}

document.querySelector(".menu-toggle")?.addEventListener("click", () => {
    document.querySelector(".nav-links")?.classList.toggle("open");
});

document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add-to-cart]");
    const closeCartButton = event.target.closest("[data-cart-close]");
    const authOpenButton = event.target.closest("[data-auth-open]");
    const authCloseButton = event.target.closest("[data-auth-close]");
    const authTab = event.target.closest("[data-auth-tab]");
    const increaseButton = event.target.closest("[data-increase]");
    const decreaseButton = event.target.closest("[data-decrease]");
    const removeButton = event.target.closest("[data-remove]");

    if (addButton) {
        addToCart(addButton.dataset.addToCart);
    }

    if (closeCartButton) {
        cartPanel.classList.remove("open");
        cartPanel.setAttribute("aria-hidden", "true");
    }

    if (authOpenButton) {
        openAuthModal();
    }

    if (authCloseButton || event.target === authModal) {
        closeAuthModal();
    }

    if (authTab) {
        document.querySelectorAll(".auth-tab").forEach(tab => tab.classList.remove("active"));
        document.querySelectorAll(".auth-form").forEach(form => form.classList.remove("active"));
        authTab.classList.add("active");
        document.getElementById(`${authTab.dataset.authTab}-form`).classList.add("active");
        setAuthMessage("");
    }

    if (increaseButton) {
        updateQuantity(increaseButton.dataset.increase, 1);
    }

    if (decreaseButton) {
        updateQuantity(decreaseButton.dataset.decrease, -1);
    }

    if (removeButton) {
        removeItem(removeButton.dataset.remove);
    }
});

cartButton?.addEventListener("click", () => {
    cartPanel.classList.toggle("open");
    cartPanel.setAttribute("aria-hidden", cartPanel.classList.contains("open") ? "false" : "true");
});

categoryFilter?.addEventListener("change", event => {
    renderProducts(event.target.value);
});

deliveryMethod?.addEventListener("change", renderCart);

document.getElementById("register-form")?.addEventListener("submit", event => {
    event.preventDefault();
    const newUser = {
        name: document.getElementById("register-name").value.trim(),
        email: document.getElementById("register-email").value.trim()
    };
    localStorage.setItem("mikeAutoUser", JSON.stringify(newUser));
    setAuthMessage("Compte créé avec succès. Vous êtes connecté.");
    updateAuthButton();
});

document.getElementById("login-form")?.addEventListener("submit", event => {
    event.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const savedUser = JSON.parse(localStorage.getItem("mikeAutoUser") || "null");
    if (!savedUser || savedUser.email !== email) {
        setAuthMessage("Créez d'abord un compte avec cet email.");
        return;
    }
    setAuthMessage(`Connexion réussie. Bienvenue ${savedUser.name}.`);
    updateAuthButton();
});

checkoutForm?.addEventListener("submit", event => {
    event.preventDefault();
    if (!cart.length) {
        checkoutMessage.textContent = "Ajoutez au moins une pièce au panier avant de payer.";
        return;
    }

    const orderNumber = `MA-${Date.now().toString().slice(-6)}`;
    checkoutMessage.textContent = `Commande ${orderNumber} confirmée en mode démonstration. Vous recevrez un récapitulatif par email.`;
    cart.splice(0, cart.length);
    saveCart();
    renderCart();
});

renderProducts();
renderCart();
updateAuthButton();


const products = [
  {
    id: "booster-box",
    name: "Mystery Booster Box",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "collector-binder",
    name: "Premium Collector Binder",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "graded-card",
    name: "Featured Graded Card",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1627856014754-2907e2355d0f?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "deck-kit",
    name: "Custom Deck Starter Kit",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1632501641765-e568d28b0015?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "sleeves",
    name: "Protective Card Sleeves",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1612036782180-6f0822045d51?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "playmat",
    name: "Limited Edition Playmat",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?auto=format&fit=crop&w=900&q=80"
  }
];

function getCart() {
  return JSON.parse(localStorage.getItem("eliteCart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("eliteCart", JSON.stringify(cart));
}

function updateCartCount() {
  const countElement = document.querySelector("#cart-count");
  if (!countElement) return;
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  countElement.textContent = count;
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  const cart = getCart();
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  updateCartCount();
  alert(`${product.name} was added to your cart.`);
}

function renderProducts() {
  const productGrid = document.querySelector("#product-grid");
  if (!productGrid) return;

  productGrid.innerHTML = products.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name} displayed as a featured collectible product">
      <h3>${product.name}</h3>
      <p class="price">$${product.price.toFixed(2)}</p>
      <p>High-quality collectible item selected for hobbyists, players, and gift shoppers.</p>
      <button class="btn btn-primary" onclick="addToCart('${product.id}')" aria-label="Add ${product.name} to shopping cart">
        Add to Cart
      </button>
    </article>
  `).join("");
}

function renderCart() {
  const cartBody = document.querySelector("#cart-body");
  const cartTotal = document.querySelector("#cart-total");
  const emptyMessage = document.querySelector("#empty-cart-message");

  if (!cartBody || !cartTotal) return;

  const cart = getCart();

  if (cart.length === 0) {
    cartBody.innerHTML = "";
    cartTotal.textContent = "$0.00";
    if (emptyMessage) emptyMessage.textContent = "Your cart is currently empty.";
    return;
  }

  if (emptyMessage) emptyMessage.textContent = "";

  cartBody.innerHTML = cart.map(item => `
    <tr>
      <td>${item.name}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td>${item.quantity}</td>
      <td>$${(item.price * item.quantity).toFixed(2)}</td>
      <td>
        <button class="btn btn-secondary" onclick="removeFromCart('${item.id}')" aria-label="Remove ${item.name} from cart">
          Remove
        </button>
      </td>
    </tr>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  updateCartCount();
  renderCart();
}

function clearCart() {
  localStorage.removeItem("eliteCart");
  sessionStorage.removeItem("eliteOrderProcessed");
  updateCartCount();
  renderCart();
  alert("Your shopping cart has been cleared.");
}

function processOrder() {
  const cart = getCart();

  if (cart.length === 0) {
    alert("Your cart is empty. Please add an item before processing an order.");
    return;
  }

  if (sessionStorage.getItem("eliteOrderProcessed") === "true") {
    alert("This order has already been processed during this session.");
    return;
  }

  sessionStorage.setItem("eliteOrderProcessed", "true");
  alert("Thank you. Your order has been processed successfully.");
}

function setupNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function setupSubscribe() {
  const form = document.querySelector("#subscribe-form");
  const email = document.querySelector("#subscribe-email");
  const message = document.querySelector("#subscribe-message");

  if (!form || !email || !message) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    const value = email.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    message.className = "message";

    if (!validEmail) {
      message.textContent = "Please enter a valid email address.";
      message.classList.add("error");
      email.setAttribute("aria-invalid", "true");
      return;
    }

    email.setAttribute("aria-invalid", "false");
    message.textContent = "Thank you for subscribing to Elite Collectibles updates.";
    message.classList.add("success");
    form.reset();
  });
}

function setupContactForm() {
  const form = document.querySelector("#contact-form");
  const fields = ["name", "email", "request"];
  const message = document.querySelector("#contact-message");

  if (!form) return;

  fields.forEach(field => {
    const input = document.querySelector(`#${field}`);
    if (!input) return;

    const savedValue = sessionStorage.getItem(`contact_${field}`);
    if (savedValue) input.value = savedValue;

    input.addEventListener("input", () => {
      sessionStorage.setItem(`contact_${field}`, input.value);
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const request = document.querySelector("#request").value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !validEmail || !request) {
      message.textContent = "Please complete all fields and enter a valid email address.";
      return;
    }

    sessionStorage.setItem("contact_lastSubmission", JSON.stringify({
      name,
      email,
      request,
      submittedAt: new Date().toISOString()
    }));

    message.style.color = "#1B7F3A";
    message.textContent = "Your custom order request was saved for this session and is ready to send.";
    form.reset();

    fields.forEach(field => sessionStorage.removeItem(`contact_${field}`));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupSubscribe();
  setupContactForm();
  renderProducts();
  renderCart();
  updateCartCount();
});

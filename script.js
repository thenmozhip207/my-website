
const products = [
  {
    id: 1,
    name: "Classic T-Shirt",
    category: "Fashion",
    price: 599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },
  {
    id: 2,
    name: "Running Shoes",
    category: "Fashion",
    price: 1999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Electronics",
    price: 2999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 5,
    name: "Leather Handbag",
    category: "Accessories",
    price: 1499,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
  },
  {
    id: 6,
    name: "Sunglasses",
    category: "Accessories",
    price: 799,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 7,
    name: "Casual Shirt",
    category: "Fashion",
    price: 999,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500"
  },
  {
    id: 8,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1799,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
  }
];

let cart = [];
let selectedCategory = "All";

function renderProducts() {
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  const grid = document.getElementById("product-grid");

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}"
           onerror="this.src='https://placehold.co/500x400?text=Product'">
      <div class="product-info">
        <small>${product.category}</small>
        <h3>${product.name}</h3>
        <div class="price">₹${product.price.toLocaleString("en-IN")}</div>
        <button class="add-btn" onclick="addToCart(${product.id})">
          Add to Cart +
        </button>
      </div>
    </div>
  `).join("");
}

function filterProducts(category, button) {
  selectedCategory = category;

  document.querySelectorAll(".category").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
  renderProducts();
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...products.find(product => product.id === id),
      quantity: 1
    });
  }

  updateCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
}

function updateCart() {
  const count = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent =
    total.toLocaleString("en-IN");

  document.getElementById("cart-items").innerHTML =
    cart.length === 0
      ? "<p>Your cart is empty.</p>"
      : cart.map(item => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <p>₹${item.price.toLocaleString("en-IN")}</p>
            <button onclick="changeQuantity(${item.id},-1)">−</button>
            ${item.quantity}
            <button onclick="changeQuantity(${item.id},1)">+</button>
          </div>
          <strong>₹${(item.price * item.quantity).toLocaleString("en-IN")}</strong>
        </div>
      `).join("");
}

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("open");
  document.getElementById("cart-overlay").classList.toggle("show");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Demo checkout only! Connect a payment gateway to accept real payments.");
}

renderProducts();
updateCart();

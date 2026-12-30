// Core Marketplace Logic (Catalog, Cart, Search, Orders, Admin Sync)

const STORAGE_KEYS = {
  PRODUCTS: 'berkahjaya_products_v1',
  CART: 'berkahjaya_cart_v1',
  ORDERS: 'berkahjaya_orders_v1'
};

// Initialize Products
function getProducts() {
  const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  if (!saved) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS;
  }
  return JSON.parse(saved);
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

// Cart Functions
function getCart() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]');
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, qty = 1) {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      qty: qty
    });
  }
  saveCart(cart);
  showToast(`"${product.name.substring(0, 32)}..." ditambahkan ke keranjang!`);
}

function updateCartQty(productId, delta) {
  let cart = getCart();
  const idx = cart.findIndex(i => i.id === productId);
  if (idx > -1) {
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart(cart);
  }
}

function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
}

function updateCartBadge() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = totalItems;
  });
}

// Orders Functions
function getOrders() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
}

function saveOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

// Format Currency IDR
function formatRupiah(num) {
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}

// Render Stars
function renderStars(rating) {
  const full = Math.floor(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full) + ` (${rating})`;
}

// Toast Notification
function showToast(message) {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

// Global Search Redirect
function handleGlobalSearch(event, isSubfolder = false) {
  event.preventDefault();
  const query = document.getElementById('global-search-input')?.value || '';
  const cat = document.getElementById('global-search-cat')?.value || 'Semua';
  const base = isSubfolder ? '../index.html' : 'index.html';
  window.location.href = `${base}?q=${encodeURIComponent(query)}&cat=${encodeURIComponent(cat)}`;
}

// Populate Category Dropdown in Header
function populateCategorySelect() {
  const select = document.getElementById('global-search-cat');
  if (!select) return;
  const products = getProducts();
  const categories = ['Semua', ...new Set(products.map(p => p.category))];
  select.innerHTML = categories.map(c => `<option value="${c}">${c}</option>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  populateCategorySelect();
});

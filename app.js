// --- 1. FULLY POPULATED EDITORIAL PRODUCT DATA (IN RUPEES) ---
const products = [
  // --- WOMENSWEAR ---
  { id: 101, name: "Silk Crepe Maxi Dress", price: 65000, category: "ladies", subcategory: "clothing", img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800", desc: "Fluid silk crepe with a draped back. Crafted in Italy." },
  { id: 102, name: "Linen Tailored Trousers", price: 32000, category: "ladies", subcategory: "clothing", img: "https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?w=800", desc: "High-waisted wide-leg trousers in organic linen." },
  { id: 103, name: "Leather Slingback Heels", price: 54000, category: "ladies", subcategory: "shoes", img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800", desc: "Minimalist leather heels with a sculpted heel." },
  { id: 104, name: "Satin Bralette", price: 14000, category: "ladies", subcategory: "lingerie", img: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=800", desc: "Pure silk satin intimates." },
  { id: 105, name: "Woven Raffia Tote", price: 42000, category: "ladies", subcategory: "accessories", img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800", desc: "Hand-woven raffia with calfskin leather trim." },

  // --- MENSWEAR ---
  { id: 201, name: "Cashmere Polo Shirt", price: 38000, category: "men", subcategory: "clothing", img: "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?w=800", desc: "Ultra-fine lightweight cashmere knit." },
  { id: 202, name: "Tailored Swim Shorts", price: 18000, category: "men", subcategory: "clothing", img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800", desc: "Quick-drying fabric with engraved hardware." },
  { id: 203, name: "Suede Loafers", price: 55000, category: "men", subcategory: "shoes", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800", desc: "Supple suede driving shoes, handcrafted." },
  { id: 204, name: "Aviator Sunglasses", price: 28000, category: "men", subcategory: "accessories", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800", desc: "Titanium frames with polarized lenses." },
  // FIXED: Reliable image link for the Men's Resort Linen Shirt
  { id: 205, name: "The Resort Linen Shirt", price: 29000, category: "men", subcategory: "clothing", img: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800", desc: "The definitive piece of the summer collection." },

  // --- MAISON (HOME) ---
  { id: 301, name: "Sculptural Ceramic Vase", price: 25000, category: "home", subcategory: "all", img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800", desc: "Hand-thrown ceramic piece by artisan masters." },
  { id: 302, name: "Belgian Linen Duvet Set", price: 52000, category: "home", subcategory: "all", img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800", desc: "Pre-washed heavyweight linen." },
  { id: 303, name: "Oud & Sea Salt Candle", price: 7500, category: "home", subcategory: "all", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800", desc: "70-hour burn time. Notes of coastal breeze and warm wood." },

  // --- BEAUTY ---
  { id: 401, name: "Luminous Foundation", price: 6500, category: "beauty", subcategory: "all", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800", desc: "Weightless serum foundation." },
  { id: 402, name: "Eau de Parfum - 'Riviera'", price: 22000, category: "beauty", subcategory: "all", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800", desc: "Bergamot, jasmine, and warm amber." },

  // --- PROMO ---
  { id: 501, name: "Silk Crepe Maxi (New)", price: 65000, category: "promo", subcategory: "new", img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800", desc: "Direct from the runway." },
  { id: 502, name: "Cashmere Polo (Archive)", price: 15000, category: "promo", subcategory: "70off", img: "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?w=800", desc: "Archival piece, limited sizing." }
];

// Helper: Format to Indian Rupees
function formatINR(number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(number);
}

// --- 2. CAROUSEL LOGIC ---
let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');

function showSlide(n) {
  slides.forEach(slide => slide.classList.remove('active'));
  slideIndex = n;
  if (slideIndex >= slides.length) slideIndex = 0;
  if (slideIndex < 0) slideIndex = slides.length - 1;
  slides[slideIndex].classList.add('active');
}

function moveSlide(step) {
  showSlide(slideIndex + step);
}
setInterval(() => moveSlide(1), 6000);

// --- 3. STATE MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('nexus-cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('nexus-user')) || null;
const sections = document.querySelectorAll('.view-section');

// --- 4. ROUTING & FILTERING (BUG FIXED) ---

// Main Navbar Links (Home, Profile, Cart)
document.querySelectorAll('.nav-link[data-target]:not(.filter-link):not(#shop-main-link)').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    showSection(e.target.getAttribute('data-target'));
  });
});

// "Shop" Main Navbar Link (Shows all products)
document.getElementById('shop-main-link').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('shop-title').innerText = "All Products";
  filterAndRenderProducts('all', 'all');
  showSection('shop');
});

// Dropdown/Mega Menu Filter Links (The specific categories)
document.querySelectorAll('.filter-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const cat = e.currentTarget.getAttribute('data-cat');
    const sub = e.currentTarget.getAttribute('data-sub');
    
    // Update Shop Title gracefully
    let title = cat === 'promo' ? 'Featured' : cat.charAt(0).toUpperCase() + cat.slice(1);
    if(sub !== 'all') title += ` — ${sub.replace(/-/g, ' ').toUpperCase()}`;
    
    document.getElementById('shop-title').innerText = title;
    
    // Filter the products BEFORE showing the section
    filterAndRenderProducts(cat, sub);
    
    // Show the section without resetting the filter
    showSection('shop');
    
    // Hide mega menu after click for better UX
    const menu = document.querySelector('.mega-menu');
    menu.style.display = 'none';
    setTimeout(() => menu.style.display = '', 300);
  });
});

// The revised showSection function (removed the forceful filter reset)
function showSection(id) {
  sections.forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  
  if (id === 'cart') renderCart();
}

// --- 5. RENDER PRODUCTS ---
function filterAndRenderProducts(category, subcategory) {
  const container = document.getElementById('product-list');
  container.innerHTML = '';
  
  let filtered = products;
  if (category !== 'all') {
    filtered = products.filter(p => p.category === category);
    if (subcategory && subcategory !== 'all') {
      filtered = filtered.filter(p => p.subcategory === subcategory);
    }
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">The collection for this category will be unveiled soon.</div>`;
    return;
  }

  filtered.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="image-wrapper">
        <img src="${prod.img}" alt="${prod.name}" class="product-img">
      </div>
      <div class="product-info">
        <h3>${prod.name}</h3>
        <p>${formatINR(prod.price)}</p>
      </div>
    `;
    card.addEventListener('click', () => viewProduct(prod));
    container.appendChild(card);
  });
}

function viewProduct(prod) {
  const container = document.getElementById('product-detail-view');
  container.innerHTML = `
    <div><img src="${prod.img}" alt="${prod.name}" class="detail-img"></div>
    <div class="detail-info">
      <h2>${prod.name}</h2>
      <p class="detail-price">${formatINR(prod.price)}</p>
      <p class="detail-desc">${prod.desc}</p>
      <button class="btn primary-btn" onclick="addToCart(${prod.id})" style="max-width: 300px;">Add to Bag</button>
    </div>
  `;
  showSection('detail');
}

// --- 6. CART LOGIC ---
window.addToCart = function(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  
  updateCartState();
  const cartBtn = document.querySelector('[data-target="cart"]');
  cartBtn.style.color = '#8C7A6B';
  setTimeout(() => cartBtn.style.color = '', 1000);
};

window.updateQty = function(id, change) {
  const item = cart.find(item => item.id === id);
  if (item) {
    item.qty += change;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    updateCartState();
    renderCart();
  }
};

window.removeFromCart = function(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartState();
  renderCart();
};

function updateCartState() {
  localStorage.setItem('nexus-cart', JSON.stringify(cart));
  document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + item.qty, 0);
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal');
  container.innerHTML = '';
  
  if (cart.length === 0) {
    container.innerHTML = '<p style="font-style: italic; color: #666;">Your bag is currently empty.</p>';
    subtotalEl.innerText = '₹0';
    return;
  }

  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <p style="color: #666; margin-bottom: 0.5rem;">${formatINR(item.price)}</p>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
        <div style="font-weight: 500;">${formatINR(item.price * item.qty)}</div>
      </div>
    `;
  });
  subtotalEl.innerText = formatINR(total);
}

// --- 7. AUTHENTICATION ---
const authBtn = document.getElementById('auth-btn');
const profileLink = document.getElementById('profile-link');
const modal = document.getElementById('login-modal');
const closeBtn = document.getElementById('close-login');
const loginForm = document.getElementById('login-form');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutMsg = document.getElementById('checkout-msg');

function checkAuth() {
  if (currentUser) {
    authBtn.style.display = 'none';
    profileLink.style.display = 'block';
    populateProfile();
  } else {
    authBtn.style.display = 'block';
    profileLink.style.display = 'none';
  }
}

authBtn.addEventListener('click', () => modal.style.display = 'flex');
closeBtn.addEventListener('click', () => modal.style.display = 'none');

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('login-name').value;
  const email = document.getElementById('login-email').value;
  
  currentUser = { name, email };
  localStorage.setItem('nexus-user', JSON.stringify(currentUser));
  
  modal.style.display = 'none';
  checkAuth();
  
  if(document.getElementById('cart').classList.contains('active')) {
      checkoutMsg.innerText = "";
  } else {
      showSection('profile');
  }
});

function populateProfile() {
  document.getElementById('user-info').innerHTML = `
    <h3 style="margin-bottom: 0.5rem;">Welcome, ${currentUser.name.split(' ')[0]}</h3>
    <p style="color: #666;">${currentUser.email}</p>
  `;
}

document.getElementById('logout-btn').addEventListener('click', () => {
  currentUser = null;
  localStorage.removeItem('nexus-user');
  checkAuth();
  showSection('home');
});

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    checkoutMsg.innerText = "Your bag is empty.";
    return;
  }
  if (!currentUser) {
    checkoutMsg.innerText = "Please sign in to proceed.";
    modal.style.display = 'flex';
  } else {
    alert("Checkout successful. Thank you for your purchase.");
    cart = [];
    updateCartState();
    renderCart();
  }
});

updateCartState();
checkAuth();
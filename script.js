// ── DOM Elements ──
const productGrid = document.getElementById('product-grid');
const skeletonGrid = document.getElementById('skeleton-grid');
const errorState = document.getElementById('error-state');
const retryBtn = document.getElementById('retry-btn');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');

// ── State ──
let allProducts = [];
let activeCategory = 'all';

// ── API URL ──
const API_URL = 'https://fakestoreapi.com/products';

// ── Show / Hide Helpers ──
function showSkeleton() {
  skeletonGrid.removeAttribute('hidden');
  productGrid.setAttribute('hidden', '');
  errorState.setAttribute('hidden', '');
}

function showProducts() {
  skeletonGrid.setAttribute('hidden', '');
  productGrid.removeAttribute('hidden');
  errorState.setAttribute('hidden', '');
}

function showError() {
  skeletonGrid.setAttribute('hidden', '');
  productGrid.setAttribute('hidden', '');
  errorState.removeAttribute('hidden');
}

// ── Render Products ──
function renderProducts(products) {
  productGrid.innerHTML = '';

  if (products.length === 0) {
    productGrid.innerHTML = `
      <div class="no-results">
        😕 No products found. Try a different search or filter.
      </div>
    `;
    showProducts();
    return;
  }

  products.forEach((product, index) => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.style.animationDelay = `${index * 0.04}s`;

    card.innerHTML = `
      <div class="product-img-wrap">
        <img
          src="${product.image}"
          alt="${product.title}"
          loading="lazy"
        />
      </div>
      <span class="product-category">${product.category}</span>
      <p class="product-title">${product.title}</p>
      <p class="product-price">$${product.price.toFixed(2)}</p>
    `;

    productGrid.appendChild(card);
  });

  showProducts();
}

// ── Fetch Products (with Cache) ──
async function fetchProducts() {
  const cached = loadFromCache();

  if (cached) {
    allProducts = cached;
    renderProducts(allProducts);
    return;
  }

  showSkeleton();

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    allProducts = data;
    saveToCache(allProducts);
    renderProducts(allProducts);

  } catch (error) {
    console.error('Fetch failed:', error);
    showError();
  }
}

// ── Event Listeners ──
retryBtn.addEventListener('click', fetchProducts);

// ── Init ──
fetchProducts();

// ── Filter Logic ──
function getFilteredProducts() {
  const query = searchInput.value.trim().toLowerCase();

  return allProducts.filter(product => {
    const matchesCategory =
      activeCategory === 'all' || product.category === activeCategory;

    const matchesSearch =
      product.title.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });
}

// ── Apply Filters ──
function applyFilters() {
  const filtered = getFilteredProducts();
  renderProducts(filtered);
}

// ── Search Event ──
searchInput.addEventListener('input', applyFilters);

// ── Category Filter Event ──
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    applyFilters();
  });
});

// ── LocalStorage Cache ──
const CACHE_KEY = 'product_explorer_cache';
const CACHE_TIME_KEY = 'product_explorer_cache_time';
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

function saveToCache(data) {
  localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  localStorage.setItem(CACHE_TIME_KEY, Date.now().toString());
}

function loadFromCache() {
  const cached = localStorage.getItem(CACHE_KEY);
  const cachedTime = localStorage.getItem(CACHE_TIME_KEY);

  if (!cached || !cachedTime) return null;

  const isExpired = Date.now() - parseInt(cachedTime) > CACHE_DURATION;
  if (isExpired) {
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(CACHE_TIME_KEY);
    return null;
  }

  return JSON.parse(cached);
}
/* =============================================================
   Plantarium — Page boutique (filtres, tri, grille, pagination)
   ============================================================= */

const PAGE_SIZE = 9;
let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
let currentCategory = 'all';
let currentSort = 'default';

const grid = () => document.getElementById('product-grid');
const loadMoreBtn = () => document.getElementById('load-more-btn');
const resultCount = () => document.getElementById('result-count');

/* --- Squelettes de chargement --- */

function showSkeletons(n = 6) {
  const g = grid();
  g.innerHTML = Array.from({ length: n }, () => `
    <div class="product-card skeleton-card" aria-hidden="true">
      <div class="skeleton skeleton-img"></div>
      <div class="card-body">
        <div class="skeleton skeleton-text short"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text medium"></div>
        <div class="skeleton skeleton-btn"></div>
      </div>
    </div>
  `).join('');
}

/* --- Rendu d'une carte produit --- */

function renderCard(p) {
  const badgeHtml = p.badge
    ? `<span class="product-badge badge-${p.badge.toLowerCase().replace(/\s+/g,'-')}">${p.badge}</span>`
    : '';
  const img = p.images?.[0] ?? 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=500&fit=crop';
  const categoryLabel = {
    'plantes-pot': 'Plantes en pot',
    'compositions': 'Compositions',
    'arbres': 'Arbres',
    'accessoires': 'Accessoires'
  }[p.category] ?? p.category;

  return `
    <article class="product-card" data-id="${p.id}">
      ${badgeHtml}
      <a href="product.html?id=${p.id}" class="card-img-link">
        <img src="${img}" alt="${p.name}" loading="lazy" class="card-img">
        <div class="card-img-overlay">
          <span class="quick-view">Voir le produit →</span>
        </div>
      </a>
      <div class="card-body">
        <span class="card-category">${categoryLabel}</span>
        <h3 class="card-title">
          <a href="product.html?id=${p.id}">${p.name}</a>
        </h3>
        <p class="card-price">${p.price.toFixed(2).replace('.', ',')} €</p>
        <button class="btn btn-primary btn-add-cart" data-id="${p.id}">
          Ajouter au panier
        </button>
      </div>
    </article>
  `;
}

/* --- Affichage de la page courante --- */

function renderPage() {
  const g = grid();
  const start = 0;
  const end = currentPage * PAGE_SIZE;
  const visible = filteredProducts.slice(start, end);

  if (currentPage === 1) {
    g.innerHTML = visible.map(renderCard).join('');
  } else {
    /* Append uniquement les nouveaux */
    const existing = g.querySelectorAll('.product-card:not(.skeleton-card)').length;
    const newItems = visible.slice(existing);
    newItems.forEach(p => {
      g.insertAdjacentHTML('beforeend', renderCard(p));
    });
  }

  /* Load more */
  const btn = loadMoreBtn();
  if (btn) {
    const hasMore = end < filteredProducts.length;
    btn.style.display = hasMore ? 'flex' : 'none';
    btn.textContent = hasMore
      ? `Voir plus (${filteredProducts.length - end} restants)`
      : '';
  }

  /* Compteur */
  const rc = resultCount();
  if (rc) rc.textContent = `${filteredProducts.length} produit${filteredProducts.length > 1 ? 's' : ''}`;

  /* Empty state */
  if (filteredProducts.length === 0) {
    g.innerHTML = `
      <div class="empty-state col-span-3">
        <div class="empty-icon">🌿</div>
        <h3>Aucun produit trouvé</h3>
        <p>Essayez une autre catégorie.</p>
        <button class="btn btn-outline" onclick="setCategory('all')">Voir tout</button>
      </div>
    `;
  }

  attachCardEvents();
}

/* --- Attachement des events sur les cartes --- */

function attachCardEvents() {
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.dataset.id;
      const product = allProducts.find(p => p.id === id);
      if (product) {
        addToCart(product);
        animateAddToCart(btn);
      }
    });
  });
}

/* --- Filtre par catégorie --- */

function setCategory(cat) {
  currentCategory = cat;
  currentPage = 1;

  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.classList.toggle('active', chip.dataset.category === cat);
  });

  applyFilters();
}

/* --- Tri --- */

function setSort(val) {
  currentSort = val;
  currentPage = 1;
  applyFilters();
}

/* --- Application des filtres + tri --- */

function applyFilters() {
  let list = currentCategory === 'all'
    ? [...allProducts]
    : allProducts.filter(p => p.category === currentCategory);

  if (currentSort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (currentSort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (currentSort === 'newest') {
    /* Mock: inverse l'ordre de l'ID pour simuler "nouveautés en premier" */
    list.sort((a, b) => parseInt(b.id) - parseInt(a.id));
  }

  filteredProducts = list;
  renderPage();
}

/* --- Init --- */

async function initShop() {
  showSkeletons(6);

  try {
    allProducts = await fetchProducts(50);
  } catch (err) {
    console.warn('Shopify fetch failed, using mock data:', err.message);
    allProducts = MOCK_PRODUCTS;
  }

  applyFilters();
}

document.addEventListener('DOMContentLoaded', () => {
  initShop();

  /* Filtres chips */
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => setCategory(chip.dataset.category));
  });

  /* Tri */
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) sortSelect.addEventListener('change', () => setSort(sortSelect.value));

  /* Load more */
  const btn = loadMoreBtn();
  if (btn) {
    btn.addEventListener('click', () => {
      currentPage++;
      renderPage();
      /* Scroll smooth vers les nouvelles cartes */
      const cards = document.querySelectorAll('.product-card');
      const targetIndex = (currentPage - 1) * PAGE_SIZE;
      if (cards[targetIndex]) {
        cards[targetIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
});

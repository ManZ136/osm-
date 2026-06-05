/* =============================================================
   Plantarium — Page produit individuelle
   ============================================================= */

let currentProduct = null;

/* --- Lecture du paramètre ?id= --- */
function getProductIdFromUrl() {
  return new URLSearchParams(window.location.search).get('id');
}

/* --- Squelette de chargement --- */
function showProductSkeleton() {
  document.getElementById('product-detail').innerHTML = `
    <div class="product-gallery skeleton-gallery">
      <div class="skeleton main-img-skeleton"></div>
      <div class="thumbnails-skeleton">
        ${Array.from({length:2}, () => '<div class="skeleton thumb-skeleton"></div>').join('')}
      </div>
    </div>
    <div class="product-info">
      <div class="skeleton skeleton-text short" style="width:100px;height:14px"></div>
      <div class="skeleton skeleton-text" style="width:80%;height:32px;margin:12px 0"></div>
      <div class="skeleton skeleton-text" style="width:120px;height:28px"></div>
      <div class="skeleton skeleton-text" style="height:80px;margin:16px 0"></div>
      <div class="skeleton skeleton-btn" style="width:200px;height:48px"></div>
    </div>
  `;
}

/* --- Rendu galerie image --- */
function renderGallery(images) {
  const main = images[0] ?? 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=700&fit=crop';
  const thumbs = images.map((src, i) => `
    <button class="thumb-btn ${i===0?'active':''}" data-src="${src}">
      <img src="${src}" alt="Vue ${i+1}" loading="lazy">
    </button>
  `).join('');

  return `
    <div class="product-gallery">
      <div class="main-img-wrap">
        <img id="main-product-img" src="${main}" alt="${currentProduct.name}" class="main-product-img">
      </div>
      <div class="thumbnails">
        ${thumbs}
      </div>
    </div>
  `;
}

/* --- Rendu info produit --- */
function renderProductInfo(p) {
  const badgeHtml = p.badge
    ? `<span class="product-badge badge-${p.badge.toLowerCase().replace(/\s+/g,'-')}">${p.badge}</span>`
    : '';
  const categoryLabel = {
    'plantes-pot': 'Plantes en pot',
    'compositions': 'Compositions',
    'arbres': 'Arbres',
    'accessoires': 'Accessoires'
  }[p.category] ?? p.category;

  const featuresHtml = p.features?.length
    ? `<ul class="product-features">${p.features.map(f => `<li><span class="feat-dot">●</span> ${f}</li>`).join('')}</ul>`
    : '';

  return `
    <div class="product-info">
      <div class="product-meta">
        ${badgeHtml}
        <span class="product-cat-label">${categoryLabel}</span>
      </div>
      <h1 class="product-title">${p.name}</h1>
      <p class="product-price">${p.price.toFixed(2).replace('.', ',')} €</p>
      <p class="product-desc">${p.description}</p>
      ${featuresHtml}
      <div class="product-actions">
        <div class="qty-selector">
          <button class="qty-btn" id="qty-minus" aria-label="Diminuer">−</button>
          <input type="number" id="qty-input" value="1" min="1" max="99" class="qty-input" aria-label="Quantité">
          <button class="qty-btn" id="qty-plus" aria-label="Augmenter">+</button>
        </div>
        <button class="btn btn-primary btn-add-cart-detail" id="add-to-cart-detail">
          🛒 Ajouter au panier
        </button>
      </div>
      <p class="free-shipping">
        <span class="check-icon">✓</span>
        Livraison offerte dès 50 € d'achat
      </p>
    </div>
  `;
}

/* --- Attache les events de la page produit --- */
function attachProductEvents(p) {
  const minus = document.getElementById('qty-minus');
  const plus = document.getElementById('qty-plus');
  const input = document.getElementById('qty-input');
  const addBtn = document.getElementById('add-to-cart-detail');

  minus?.addEventListener('click', () => {
    const v = Math.max(1, parseInt(input.value) - 1);
    input.value = v;
  });
  plus?.addEventListener('click', () => {
    const v = Math.min(99, parseInt(input.value) + 1);
    input.value = v;
  });
  input?.addEventListener('change', () => {
    let v = parseInt(input.value);
    if (isNaN(v) || v < 1) v = 1;
    if (v > 99) v = 99;
    input.value = v;
  });

  addBtn?.addEventListener('click', () => {
    const qty = parseInt(input.value) || 1;
    addToCart(p, qty);
    animateAddToCart(addBtn);
  });

  /* Galerie thumbnails */
  document.querySelectorAll('.thumb-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.thumb-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mainImg = document.getElementById('main-product-img');
      if (mainImg) {
        mainImg.style.opacity = '0';
        setTimeout(() => {
          mainImg.src = btn.dataset.src;
          mainImg.style.opacity = '1';
        }, 200);
      }
    });
  });
}

/* --- Section "Vous aimerez aussi" --- */
function renderRelated(currentId, category) {
  const related = MOCK_PRODUCTS
    .filter(p => p.id !== String(currentId))
    .filter(p => p.category === category)
    .concat(MOCK_PRODUCTS.filter(p => p.id !== String(currentId) && p.category !== category))
    .slice(0, 4);

  const section = document.getElementById('related-section');
  if (!section) return;

  section.innerHTML = `
    <h2 class="section-title">Vous aimerez aussi</h2>
    <div class="related-grid">
      ${related.map(p => {
        const img = p.images?.[0] ?? '';
        return `
          <article class="product-card" data-id="${p.id}">
            ${p.badge ? `<span class="product-badge badge-${p.badge.toLowerCase().replace(/\s+/g,'-')}">${p.badge}</span>` : ''}
            <a href="product.html?id=${p.id}" class="card-img-link">
              <img src="${img}" alt="${p.name}" loading="lazy" class="card-img">
            </a>
            <div class="card-body">
              <h3 class="card-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
              <p class="card-price">${p.price.toFixed(2).replace('.', ',')} €</p>
              <button class="btn btn-primary btn-add-cart" data-id="${p.id}">Ajouter au panier</button>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;

  /* Events des cartes similaires */
  section.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const prod = MOCK_PRODUCTS.find(p => p.id === id);
      if (prod) { addToCart(prod); animateAddToCart(btn); }
    });
  });
}

/* --- Mise à jour du breadcrumb --- */
function updateBreadcrumb(p) {
  const bc = document.getElementById('product-breadcrumb');
  if (bc) bc.innerHTML = `
    <a href="index.html">Accueil</a>
    <span>›</span>
    <a href="shop.html">Boutique</a>
    <span>›</span>
    <span>${p.name}</span>
  `;
}

/* --- Init --- */
async function initProduct() {
  const id = getProductIdFromUrl();
  if (!id) {
    window.location.href = 'shop.html';
    return;
  }

  showProductSkeleton();

  try {
    currentProduct = await fetchProductById(id);
  } catch (err) {
    console.warn('Shopify fetch failed:', err.message);
    currentProduct = MOCK_PRODUCTS.find(p => p.id === String(id)) ?? null;
  }

  if (!currentProduct) {
    document.getElementById('product-detail').innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">🌿</div>
        <h3>Produit introuvable</h3>
        <a href="shop.html" class="btn btn-primary">Retour à la boutique</a>
      </div>
    `;
    return;
  }

  const container = document.getElementById('product-detail');
  container.innerHTML = renderGallery(currentProduct.images) + renderProductInfo(currentProduct);

  updateBreadcrumb(currentProduct);
  attachProductEvents(currentProduct);
  renderRelated(currentProduct.id, currentProduct.category);

  document.title = `${currentProduct.name} — Plantarium`;
}

document.addEventListener('DOMContentLoaded', initProduct);

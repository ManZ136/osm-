/* =============================================================
   Plantarium — Gestion du panier (localStorage + Shopify sync)
   ============================================================= */

const CART_KEY = 'plantarium_cart';

/* --- CRUD localStorage --- */

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(product, qty = 1) {
  const cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({
      id: product.id,
      variantId: product.variantId,
      name: product.name,
      price: product.price,
      image: product.images?.[0] ?? '',
      quantity: qty
    });
  }
  saveCart(cart);
  showAddToCartToast(product.name);
}

function removeFromCart(id) {
  saveCart(getCart().filter(i => i.id !== id));
}

function updateQuantity(id, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  if (qty <= 0) { removeFromCart(id); return; }
  item.quantity = qty;
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
}

function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.quantity, 0);
}

function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.quantity, 0);
}

/* --- Badge --- */

function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

/* --- Toast notification --- */

function showAddToCartToast(name) {
  const existing = document.getElementById('cart-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'cart-toast';
  toast.className = 'cart-toast';
  toast.innerHTML = `
    <span class="toast-icon">🛒</span>
    <span><strong>${name}</strong> ajouté au panier !</span>
  `;
  document.body.appendChild(toast);

  /* Trigger animation */
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

/* --- Animation carte produit --- */

function animateAddToCart(btn) {
  const card = btn.closest('.product-card');
  if (!card) return;
  card.classList.add('added');
  btn.textContent = '✓ Ajouté';
  btn.disabled = true;
  setTimeout(() => {
    card.classList.remove('added');
    btn.textContent = 'Ajouter au panier';
    btn.disabled = false;
  }, 1500);
}

/* --- Checkout Shopify --- */

async function syncCartAndCheckout() {
  const cart = getCart();
  if (!cart.length) return;

  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.disabled = true;
    checkoutBtn.textContent = 'Chargement…';
  }

  /* Si Shopify pas configuré, affiche un message */
  if (!isShopifyConfigured()) {
    alert('Shopify n\'est pas encore configuré. Ajoutez vos credentials dans js/config.js pour activer le checkout.');
    if (checkoutBtn) {
      checkoutBtn.disabled = false;
      checkoutBtn.textContent = 'Passer commande';
    }
    return;
  }

  try {
    const lines = cart.map(i => ({
      merchandiseId: i.variantId.includes('gid://') ? i.variantId : `gid://shopify/ProductVariant/${i.variantId.replace('v', '')}`,
      quantity: i.quantity
    }));
    const { checkoutUrl } = await createShopifyCart(lines);
    clearCart();
    window.location.href = checkoutUrl;
  } catch (err) {
    console.error('Checkout error:', err);
    alert('Une erreur est survenue. Veuillez réessayer.');
    if (checkoutBtn) {
      checkoutBtn.disabled = false;
      checkoutBtn.textContent = 'Passer commande';
    }
  }
}

/* Init badge sur chaque page */
document.addEventListener('DOMContentLoaded', updateCartBadge);

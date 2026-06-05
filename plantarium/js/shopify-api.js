/* =============================================================
   Plantarium — Shopify Storefront API
   Utilise MOCK_PRODUCTS si les credentials ne sont pas configurés
   ============================================================= */

const isShopifyConfigured = () =>
  SHOPIFY_CONFIG.storeDomain !== 'YOUR_STORE.myshopify.com' &&
  SHOPIFY_CONFIG.storefrontAccessToken !== 'YOUR_STOREFRONT_ACCESS_TOKEN';

async function shopifyFetch(query, variables = {}) {
  const url = `https://${SHOPIFY_CONFIG.storeDomain}/api/${SHOPIFY_CONFIG.apiVersion}/graphql.json`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': SHOPIFY_CONFIG.storefrontAccessToken
    },
    body: JSON.stringify({ query, variables })
  });
  if (!res.ok) throw new Error(`Shopify API error: ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0].message);
  return json.data;
}

/* Normalise un nœud produit Shopify vers le format interne */
function normalizeProduct(node) {
  const variant = node.variants?.edges?.[0]?.node;
  return {
    id: node.id.split('/').pop(),
    variantId: variant?.id ?? '',
    name: node.title,
    price: parseFloat(variant?.price?.amount ?? 0),
    category: node.productType?.toLowerCase().replace(/\s+/g, '-') || 'plantes-pot',
    badge: node.tags?.includes('bestseller') ? 'Bestseller' : node.tags?.includes('nouveau') ? 'Nouveau' : null,
    images: node.images?.edges?.map(e => e.node.url) ?? [],
    description: node.description ?? '',
    features: []
  };
}

/* Récupère la liste des produits (Shopify ou mock) */
async function fetchProducts(limit = 20) {
  if (!isShopifyConfigured()) return MOCK_PRODUCTS.slice(0, limit);

  const data = await shopifyFetch(`
    query GetProducts($limit: Int!) {
      products(first: $limit) {
        edges {
          node {
            id title description productType tags
            images(first: 3) { edges { node { url } } }
            variants(first: 1) {
              edges { node { id price { amount } } }
            }
          }
        }
      }
    }
  `, { limit });

  return data.products.edges.map(e => normalizeProduct(e.node));
}

/* Récupère un produit par ID */
async function fetchProductById(id) {
  if (!isShopifyConfigured()) {
    return MOCK_PRODUCTS.find(p => p.id === String(id)) ?? null;
  }

  const gid = id.includes('gid://') ? id : `gid://shopify/Product/${id}`;
  const data = await shopifyFetch(`
    query GetProduct($id: ID!) {
      product(id: $id) {
        id title description productType tags
        images(first: 5) { edges { node { url } } }
        variants(first: 1) {
          edges { node { id price { amount } } }
        }
      }
    }
  `, { id: gid });

  return data.product ? normalizeProduct(data.product) : null;
}

/* Crée un panier Shopify et retourne { cartId, checkoutUrl } */
async function createShopifyCart(lines) {
  const data = await shopifyFetch(`
    mutation CartCreate($lines: [CartLineInput!]) {
      cartCreate(input: { lines: $lines }) {
        cart {
          id
          checkoutUrl
        }
        userErrors { field message }
      }
    }
  `, { lines });

  const { cart, userErrors } = data.cartCreate;
  if (userErrors?.length) throw new Error(userErrors[0].message);
  return { cartId: cart.id, checkoutUrl: cart.checkoutUrl };
}

/* Ajoute des articles à un panier existant */
async function addLinesToCart(cartId, lines) {
  const data = await shopifyFetch(`
    mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart { id checkoutUrl }
        userErrors { field message }
      }
    }
  `, { cartId, lines });

  const { cart, userErrors } = data.cartLinesAdd;
  if (userErrors?.length) throw new Error(userErrors[0].message);
  return cart.checkoutUrl;
}

/* Récupère l'URL de checkout à partir d'un cartId */
async function getCheckoutUrl(cartId) {
  const data = await shopifyFetch(`
    query GetCart($cartId: ID!) {
      cart(id: $cartId) { checkoutUrl }
    }
  `, { cartId });
  return data.cart?.checkoutUrl ?? null;
}

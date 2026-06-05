/* =============================================================
   Plantarium — Configuration Shopify Storefront API
   ============================================================= */

const SHOPIFY_CONFIG = {
  storeDomain: 'YOUR_STORE.myshopify.com',
  storefrontAccessToken: 'YOUR_STOREFRONT_ACCESS_TOKEN',
  apiVersion: '2024-01'
};

/* 12 produits fictifs pour le développement / fallback */
const MOCK_PRODUCTS = [
  {
    id: '1',
    variantId: 'v1',
    name: 'Monstera Deliciosa Artificielle',
    price: 49.90,
    category: 'plantes-pot',
    badge: 'Bestseller',
    images: [
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1585338107-40ba2cf55c5d?w=600&h=700&fit=crop'
    ],
    description: 'Un magnifique monstera artificiel ultra-réaliste, parfait pour illuminer votre intérieur sans aucun entretien. Feuilles découpées caractéristiques, tige robuste, pot en céramique blanc inclus.',
    features: ['Hauteur : 80 cm', 'Pot céramique inclus', 'Anti-UV', 'Lavable à l\'eau']
  },
  {
    id: '2',
    variantId: 'v2',
    name: 'Ficus Lyrata Artificiel Grand Format',
    price: 89.90,
    category: 'arbres',
    badge: 'Nouveau',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=600&h=700&fit=crop'
    ],
    description: 'Ce ficus lyrata imposant apportera une touche végétale luxuriante à votre salon. Feuilles grand format en soie premium, tige naturelle véritable.',
    features: ['Hauteur : 150 cm', 'Tige naturelle', 'Feuilles soie premium', 'Pot béton inclus']
  },
  {
    id: '3',
    variantId: 'v3',
    name: 'Composition Tropicale en Vase',
    price: 34.90,
    category: 'compositions',
    badge: null,
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=700&fit=crop'
    ],
    description: 'Arrangement floral artificiel avec palmiers miniatures et fleurs exotiques dans un vase en céramique. Idéal pour une table basse ou une console.',
    features: ['Hauteur totale : 50 cm', 'Vase céramique inclus', 'Composition fixe', 'Entretien zéro']
  },
  {
    id: '4',
    variantId: 'v4',
    name: 'Cactus Décoratif Set de 3',
    price: 27.90,
    category: 'plantes-pot',
    badge: 'Bestseller',
    images: [
      'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600&h=700&fit=crop'
    ],
    description: 'Trio de cactus artificiels dans des pots en terre cuite. Hauteurs variées pour un effet visuel optimal. Tendance et sans arrosage !',
    features: ['Set de 3 pièces', 'Pots terre cuite', 'Hauteurs : 12/18/24 cm', 'Finition réaliste']
  },
  {
    id: '5',
    variantId: 'v5',
    name: 'Bambou Artificiel 150cm',
    price: 69.90,
    category: 'arbres',
    badge: null,
    images: [
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1558618047-3c9236d3bba5?w=600&h=700&fit=crop'
    ],
    description: 'Tige de bambou naturelle aux feuilles artificielles premium. Idéal pour créer une atmosphère zen et délimiter des espaces.',
    features: ['Hauteur : 150 cm', 'Tige bambou naturelle', 'Feuilles artificielles', 'Pot galets inclus']
  },
  {
    id: '6',
    variantId: 'v6',
    name: 'Pothos Doré en Suspension',
    price: 22.90,
    category: 'plantes-pot',
    badge: null,
    images: [
      'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1604398017983-e22e2d35e791?w=600&h=700&fit=crop'
    ],
    description: 'Pothos artificiel retombant dans un pot suspendu en macramé. Parfait pour les étagères et rebords de fenêtre. Tiges flexibles repositionnables.',
    features: ['Longueur tiges : 60 cm', 'Suspension macramé', 'Tiges flexibles', 'Pot terre cuite']
  },
  {
    id: '7',
    variantId: 'v7',
    name: 'Bouquet Pampa & Herbes Séchées',
    price: 39.90,
    category: 'compositions',
    badge: 'Nouveau',
    images: [
      'https://images.unsplash.com/photo-1487530811015-780fbd24eddb?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=700&fit=crop'
    ],
    description: 'Superbe bouquet de pampa et herbes des pampas, tendance bohème. Aucun entretien requis, aucune allergie. Style Boho-Chic intemporel.',
    features: ['Hauteur : 70 cm', '7 tiges pampa', 'Style bohème', 'Sans allergènes']
  },
  {
    id: '8',
    variantId: 'v8',
    name: 'Olivier Artificiel en Pot',
    price: 79.90,
    category: 'arbres',
    badge: null,
    images: [
      'https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=700&fit=crop'
    ],
    description: 'Superbe olivier aux branches tortueuses avec olives décoratives. Apporte un charme méditerranéen authentique à votre intérieur ou terrasse.',
    features: ['Hauteur : 120 cm', 'Olives décoratives', 'Pot béton beige', 'Intérieur & extérieur']
  },
  {
    id: '9',
    variantId: 'v9',
    name: 'Succulentes Assortiment x6',
    price: 31.90,
    category: 'plantes-pot',
    badge: 'Bestseller',
    images: [
      'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600&h=700&fit=crop'
    ],
    description: 'Lot de 6 succulentes artificielles dans des pots individuels. Parfait pour décorer un bureau, une bibliothèque ou une salle de bain.',
    features: ['6 pièces variées', 'Pots individuels', 'Diamètre : 6-10 cm', 'Détail ultra-réaliste']
  },
  {
    id: '10',
    variantId: 'v10',
    name: 'Cache-Pot Céramique Blanc',
    price: 18.90,
    category: 'accessoires',
    badge: null,
    images: [
      'https://images.unsplash.com/photo-1604398017983-e22e2d35e791?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&h=700&fit=crop'
    ],
    description: 'Cache-pot en céramique blanc mat avec texture striée. Compatible avec toutes nos plantes en pot. Fabrication artisanale, finition soignée.',
    features: ['Diamètre : 14 cm', 'Céramique mat', 'Texture striée', 'Artisanal']
  },
  {
    id: '11',
    variantId: 'v11',
    name: 'Composition Jungle Tropicale',
    price: 59.90,
    category: 'compositions',
    badge: 'Bestseller',
    images: [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=700&fit=crop'
    ],
    description: 'Grande composition avec feuilles de bananier, monsteras et héliconieas artificielles dans un pot en rotin tressé. Effet jungle immédiat.',
    features: ['Hauteur : 65 cm', 'Pot rotin tressé', 'Mix 5 espèces', 'Ambiance jungle']
  },
  {
    id: '12',
    variantId: 'v12',
    name: 'Support Macramé Plante',
    price: 15.90,
    category: 'accessoires',
    badge: 'Nouveau',
    images: [
      'https://images.unsplash.com/photo-1558618047-3c9236d3bba5?w=600&h=700&fit=crop',
      'https://images.unsplash.com/photo-1604398017983-e22e2d35e791?w=600&h=700&fit=crop'
    ],
    description: 'Suspension en macramé coton naturel pour accrocher vos plantes avec style. Nœuds faits à la main, résistant jusqu\'à 3 kg.',
    features: ['Coton naturel', 'Fait à la main', 'Résistance : 3 kg', 'Longueur : 80 cm']
  }
];

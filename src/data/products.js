// Catálogo semilla, inspirado en el catálogo original de testshoestore.tk
// (nombres de marca ficticios para evitar el uso de marcas reales).

const SIZES_US = ['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5'];

const products = [
  {
    id: 'gore-slipper-charcoal-tweed',
    name: 'Gore Slipper - Charcoal Tweed',
    brand: 'Gaia',
    description:
      'Relax in the men\'s Acorn Gore Slipper this fall and winter. Warm, Italian wool uppers and contoured TPR rubber cup soles will keep you feeling comfortable throughout your day.',
    price: 1100.0,
    discountPrice: 880.0,
    inStock: true,
    sizes: SIZES_US,
    silhouette: 'slipper',
    color: '#4b4038',
    category: 'men',
    featured: true,
  },
  {
    id: 'baqueira-bootie-olmo',
    name: "Women's Bootie Baqueira - Olmo",
    brand: 'Gaia',
    description:
      'Handcrafted leather bootie with a stacked heel and side zip. Elm-toned suede upper, cushioned insole.',
    price: 2899.99,
    discountPrice: null,
    inStock: true,
    sizes: SIZES_US,
    silhouette: 'bootie',
    color: '#a97a4a',
    category: 'women',
    featured: true,
  },
  {
    id: 'baqueira-bootie-arcilla',
    name: "Women's Bootie Baqueira - Arcilla",
    brand: 'Gaia',
    description:
      'Handcrafted leather bootie with a stacked heel and side zip. Clay-toned suede upper, cushioned insole.',
    price: 2899.99,
    discountPrice: null,
    inStock: true,
    sizes: SIZES_US,
    silhouette: 'bootie',
    color: '#b5613a',
    category: 'women',
    featured: true,
  },
  {
    id: 'vitrus-oxford-black',
    name: "Men's Vitrus Oxford - Black",
    brand: 'Norden',
    description:
      'Classic oxford silhouette in full-grain black leather. Hand-stitched welt, leather sole with rubber heel guard.',
    price: 4200.0,
    discountPrice: null,
    inStock: true,
    sizes: SIZES_US,
    silhouette: 'oxford',
    color: '#221812',
    category: 'men',
    featured: false,
  },
  {
    id: 'unnature-time-black',
    name: 'Un.Nature Time - Black',
    brand: 'Un.Nature',
    description:
      'Minimalist black leather sneaker with a recycled-rubber outsole. Everyday comfort, understated look.',
    price: 2639.99,
    discountPrice: null,
    inStock: true,
    sizes: SIZES_US,
    silhouette: 'sneaker',
    color: '#2b2b2b',
    category: 'men',
    featured: false,
  },
  {
    id: 'trailhead-mother-of-all-boots',
    name: "Trailhead Men's Mother of All Boots",
    brand: 'Trailhead',
    description:
      'Rugged waterproof hiking boot built for cold-weather trails. Reinforced toe cap, aggressive lug outsole.',
    price: 1599.99,
    discountPrice: null,
    inStock: true,
    sizes: SIZES_US,
    silhouette: 'hiking-boot',
    color: '#4a372a',
    category: 'men',
    featured: false,
  },
  {
    id: 'norden-vitrus-black',
    name: "Norden Men's Vitrus - Black",
    brand: 'Norden',
    description:
      'Everyday derby shoe in matte black leather with a lightweight EVA-cushioned sole.',
    price: 2940.0,
    discountPrice: null,
    inStock: true,
    sizes: SIZES_US,
    silhouette: 'oxford',
    color: '#2e2118',
    category: 'men',
    featured: false,
  },
  {
    id: 'baqueira-bootie-otono',
    name: "Women's Bootie Baqueira - Otoño",
    brand: 'Gaia',
    description:
      'Handcrafted leather bootie in a warm autumn tone, stacked heel and side zip.',
    price: 2899.99,
    discountPrice: null,
    inStock: true,
    sizes: SIZES_US,
    silhouette: 'bootie',
    color: '#8a4620',
    category: 'women',
    featured: false,
  },
];

function all() {
  return products;
}

function findById(id) {
  return products.find((p) => p.id === id) || null;
}

function featured() {
  return products.filter((p) => p.featured);
}

function discounted() {
  return products.filter((p) => p.discountPrice != null);
}

function search(query) {
  if (!query) return [];
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
}

module.exports = { all, findById, featured, discounted, search, SIZES_US };

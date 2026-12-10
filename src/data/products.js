export const CATEGORIES = [
  { id: 'all', name: 'All Ornaments' },
  { id: 'bridal', name: 'Bridal Sets' },
  { id: 'necklaces', name: 'Necklaces & Chokers' },
  { id: 'earrings', name: 'Earrings & Jhumkas' },
  { id: 'bangles', name: 'Bangles & Kadas' },
  { id: 'headpieces', name: 'Maang Tikka & Hair' },
  { id: 'waistbands', name: 'Waistbands & Anklets' },
  { id: 'rings', name: 'Rings & Hathphool' },
];

export const DUMMY_PRODUCTS = [
  {
    id: 'orn-001',
    name: 'Royal Kundan & Pearl Bridal Necklace Set',
    category: 'bridal',
    categoryName: 'Bridal Sets',
    image: '/images/ornaments/bridal_kundan_set.jpg',
    specs: [
      { icon: 'Crown', label: '22K Gold Plated' },
      { icon: 'Gem', label: 'Kundan & Pearl' },
      { icon: 'Sparkles', label: 'Full Bridal Set' },
    ],
    tags: ['Wedding & Reception'],
    bullets: ['Complete bridal set with choker, rani haar, jhumkas, and maang tikka'],
    offer: 'Includes Matching Earrings & Tikka',
    rentalPrice: 2800,
    priceUnit: 'day',
    stock: 3,
    isAvailable: true,
    expectedAvailability: null,
  },
  {
    id: 'orn-002',
    name: 'Antique Temple Lakshmi Long Haram',
    category: 'necklaces',
    categoryName: 'Necklaces & Chokers',
    image: '/images/ornaments/temple_haram.jpg',
    specs: [
      { icon: 'Award', label: 'Matte Antique Gold' },
      { icon: 'Gem', label: 'Kemp Rubies' },
      { icon: 'Shield', label: 'Skin-Safe Alloy' },
    ],
    tags: ['Muhurtham & Temple'],
    bullets: ['Handcrafted South Indian temple haram with Goddess Lakshmi motifs and pearl drops'],
    offer: 'Free Velvet Storage Box',
    rentalPrice: 1650,
    priceUnit: 'day',
    stock: 5,
    isAvailable: true,
    expectedAvailability: null,
  },
  {
    id: 'orn-003',
    name: 'Jadau Polki Emerald Choker Set',
    category: 'necklaces',
    categoryName: 'Necklaces & Chokers',
    image: '/images/ornaments/polki_choker.jpg',
    specs: [
      { icon: 'Gem', label: 'Uncut Polki' },
      { icon: 'Sparkles', label: 'Emerald Drops' },
      { icon: 'Layers', label: 'Adjustable Dori' },
    ],
    tags: ['Sangeet & Cocktail'],
    bullets: ['Regal jadau polki choker paired with matching chandbali studs for evening events'],
    offer: 'Includes Matching Studs',
    rentalPrice: 2200,
    priceUnit: 'day',
    stock: 0,
    isAvailable: false,
    expectedAvailability: '24 Nov',
  },
  {
    id: 'orn-004',
    name: 'Bridal Gold-Plated Chandbali Jhumka Earrings',
    category: 'earrings',
    categoryName: 'Earrings & Jhumkas',
    image: '/images/ornaments/jhumka_earrings.jpg',
    specs: [
      { icon: 'Sparkles', label: 'Kundan & Meena' },
      { icon: 'Star', label: 'Lightweight Fit' },
      { icon: 'Shield', label: 'Ear Support Chain' },
    ],
    tags: ['Mehendi & Festive'],
    bullets: ['Statement chandbali jhumkas with cascading pearl drops and cushioned backs'],
    offer: 'Free Sahare Ear Chains',
    rentalPrice: 650,
    priceUnit: 'day',
    stock: 7,
    isAvailable: true,
    expectedAvailability: null,
  },
  {
    id: 'orn-005',
    name: 'Traditional Kemp & Pearl Kada Bangles (Pair)',
    category: 'bangles',
    categoryName: 'Bangles & Kadas',
    image: '/images/ornaments/kemp_bangles.jpg',
    specs: [
      { icon: 'Award', label: 'Antique Finish' },
      { icon: 'Gem', label: 'Ruby Kemp Stones' },
      { icon: 'Layers', label: 'Sizes 2.4 - 2.8' },
    ],
    tags: ['Bridal & Classical'],
    bullets: ['Screw-clasp openable temple kadas crafted for effortless sizing and secure wear'],
    offer: 'Free Size Adjustment',
    rentalPrice: 550,
    priceUnit: 'day',
    stock: 6,
    isAvailable: true,
    expectedAvailability: null,
  },
  {
    id: 'orn-006',
    name: 'American Diamond (AD) Tennis Bangles (Set of 4)',
    category: 'bangles',
    categoryName: 'Bangles & Kadas',
    image: '/images/ornaments/diamond_bangles.jpg',
    specs: [
      { icon: 'Sparkles', label: 'AAA Zirconia' },
      { icon: 'Star', label: 'Rhodium Plated' },
      { icon: 'Layers', label: 'Set of 4' },
    ],
    tags: ['Reception & Party'],
    bullets: ['High-lustre rhodium-plated AD bangles that complement gowns and silk sarees'],
    offer: 'Anti-Tarnish Pouch Included',
    rentalPrice: 750,
    priceUnit: 'day',
    stock: 4,
    isAvailable: true,
    expectedAvailability: null,
  },
  {
    id: 'orn-007',
    name: 'Bridal Kundan Passa & Maang Tikka Set',
    category: 'headpieces',
    categoryName: 'Maang Tikka & Hair',
    image: '/images/ornaments/maang_tikka.jpg',
    specs: [
      { icon: 'Crown', label: 'Kundan Filigree' },
      { icon: 'Sparkles', label: 'Pearl Clusters' },
      { icon: 'Shield', label: 'Secure Hair Hook' },
    ],
    tags: ['Nikah & Bridal'],
    bullets: ['Coordinated side passa and center maang tikka designed for classic bridal styling'],
    offer: 'Includes Bobby Pins Set',
    rentalPrice: 800,
    priceUnit: 'day',
    stock: 5,
    isAvailable: true,
    expectedAvailability: null,
  },
  {
    id: 'orn-008',
    name: 'Antique Temple Waistband (Vaddanam)',
    category: 'waistbands',
    categoryName: 'Waistbands & Anklets',
    image: '/images/ornaments/vaddanam.jpg',
    specs: [
      { icon: 'Award', label: 'Embossed Gold' },
      { icon: 'Gem', label: 'Ruby & Pearl' },
      { icon: 'Layers', label: '28" - 38" Fit' },
    ],
    tags: ['Kanjeevaram & Bridal'],
    bullets: ['Flexible linked temple oddiyanam / kamarbandh with adjustable back chain'],
    offer: 'Free Extension Chain',
    rentalPrice: 1200,
    priceUnit: 'day',
    stock: 3,
    isAvailable: true,
    expectedAvailability: null,
  },
  {
    id: 'orn-009',
    name: 'Bridal Pearl Nath & Hathphool Combo',
    category: 'rings',
    categoryName: 'Rings & Hathphool',
    image: '/images/ornaments/nath_ring.jpg',
    specs: [
      { icon: 'Heart', label: 'Clip-On Nath' },
      { icon: 'Sparkles', label: '5-Finger Harness' },
      { icon: 'Gem', label: 'Kundan & Pearl' },
    ],
    tags: ['Haldi & Wedding'],
    bullets: ['Non-piercing bridal nose ring with beaded chain paired with adjustable hathphool'],
    offer: 'No Piercing Required',
    rentalPrice: 600,
    priceUnit: 'day',
    stock: 0,
    isAvailable: false,
    expectedAvailability: '26 Nov',
  },
  {
    id: 'orn-010',
    name: 'Silver-Finish Bridal Payal (Anklet Pair)',
    category: 'waistbands',
    categoryName: 'Waistbands & Anklets',
    image: '/images/ornaments/payal_anklet.jpg',
    specs: [
      { icon: 'Sparkles', label: '92.5 Silver Look' },
      { icon: 'Star', label: 'Soft Ghungroo' },
      { icon: 'Layers', label: '10.5" Standard' },
    ],
    tags: ['Wedding & Sangeet'],
    bullets: ['Delicate bridal payal with soft-chime ghungroo bells and kundan stone clasps'],
    offer: 'Includes Toe Rings (Bichiya)',
    rentalPrice: 450,
    priceUnit: 'day',
    stock: 8,
    isAvailable: true,
    expectedAvailability: null,
  },
  {
    id: 'orn-011',
    name: 'South Indian Bridal Hair Jada & Pins',
    category: 'headpieces',
    categoryName: 'Maang Tikka & Hair',
    image: '/images/ornaments/hair_jada.jpg',
    specs: [
      { icon: 'Crown', label: '9-Piece Jada' },
      { icon: 'Gem', label: 'Kemp & Pearl' },
      { icon: 'Shield', label: 'Lightweight Base' },
    ],
    tags: ['Braid & Muhurtham'],
    bullets: ['Traditional nine-piece bridal braid ornament with matching Surya-Chandra hairpins'],
    offer: 'Includes Surya-Chandra Clips',
    rentalPrice: 950,
    priceUnit: 'day',
    stock: 4,
    isAvailable: true,
    expectedAvailability: null,
  },
  {
    id: 'orn-012',
    name: 'Statement Emerald & AD Cocktail Ring',
    category: 'rings',
    categoryName: 'Rings & Hathphool',
    image: '/images/ornaments/cocktail_ring.jpg',
    specs: [
      { icon: 'Gem', label: 'Hydro Emerald' },
      { icon: 'Sparkles', label: 'AD Halo Cut' },
      { icon: 'Layers', label: 'Free Size Band' },
    ],
    tags: ['Engagement & Party'],
    bullets: ['Oversized octagonal emerald centerpiece framed in micro-pavé zirconia stones'],
    offer: 'Complimentary Velvet Ring Box',
    rentalPrice: 350,
    priceUnit: 'day',
    stock: 9,
    isAvailable: true,
    expectedAvailability: null,
  },
];

const PRODUCTS_STORAGE_KEY = 'rentora_products';

export const getStoredProducts = () => {
  try {
    const stored = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (
        Array.isArray(parsed) &&
        parsed.length > 0 &&
        !parsed.some((p) => String(p.id).startsWith('tool-') || String(p.image).includes('/images/tools/'))
      ) {
        return parsed;
      }
    }
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(DUMMY_PRODUCTS));
    return DUMMY_PRODUCTS;
  } catch {
    return DUMMY_PRODUCTS;
  }
};

export const saveStoredProducts = (products) => {
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    window.dispatchEvent(new Event('rentora_products_updated'));
  } catch {
    // ignore storage errors
  }
};

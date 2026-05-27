export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  category: string
  sizes: string[]
  colors: { name: string; hex: string }[]
  inStock: boolean
  featured: boolean
  rating: number
  reviews: number
}

export const products: Product[] = [
  {
    id: "1",
    name: "Organic Cotton Bathrobe",
    description: "Luxuriously soft organic cotton bathrobe with a relaxed fit. Perfect for lounging after a spa day or morning routines. Features deep pockets and a matching belt.",
    price: 89.99,
    originalPrice: 129.99,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop"
    ],
    category: "Apparel",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Sage", hex: "#9CAF88" },
      { name: "Charcoal", hex: "#36454F" }
    ],
    inStock: true,
    featured: true,
    rating: 4.8,
    reviews: 124
  },
  {
    id: "2",
    name: "Handwoven Jute Area Rug",
    description: "Artisan-crafted jute rug with natural fibers and intricate weaving patterns. Adds warmth and texture to any living space. Sustainable and eco-friendly materials.",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=800&fit=crop"
    ],
    category: "Rugs",
    sizes: ["4x6", "5x8", "8x10", "9x12"],
    colors: [
      { name: "Natural", hex: "#D4B896" },
      { name: "Ivory", hex: "#FFFFF0" }
    ],
    inStock: true,
    featured: true,
    rating: 4.9,
    reviews: 89
  },
  {
    id: "3",
    name: "Ceramic Planter Set",
    description: "Set of 3 hand-glazed ceramic planters in complementary sizes. Each piece features a unique reactive glaze finish. Includes drainage holes and saucers.",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&h=800&fit=crop"
    ],
    category: "Home Decor",
    sizes: ["Small Set", "Medium Set", "Large Set"],
    colors: [
      { name: "Terracotta", hex: "#E2725B" },
      { name: "Sage Green", hex: "#9CAF88" },
      { name: "Stone", hex: "#928E85" }
    ],
    inStock: true,
    featured: false,
    rating: 4.7,
    reviews: 56
  },
  {
    id: "4",
    name: "Linen Throw Pillow Cover",
    description: "Premium Belgian linen pillow cover with invisible zipper closure. Stonewashed for a soft, lived-in feel. Standard 18x18 inch size fits most inserts.",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1629949009765-40fc74c9ec21?w=600&h=800&fit=crop"
    ],
    category: "Pillows",
    sizes: ["18x18", "20x20", "22x22", "Lumbar"],
    colors: [
      { name: "Oatmeal", hex: "#E8DCC4" },
      { name: "Dusty Rose", hex: "#D4A5A5" },
      { name: "Slate Blue", hex: "#6A7B8B" },
      { name: "Moss", hex: "#8A9A5B" }
    ],
    inStock: true,
    featured: true,
    rating: 4.6,
    reviews: 203
  },
  {
    id: "5",
    name: "Bamboo Bath Mat",
    description: "Eco-friendly bamboo bath mat with anti-slip backing. Water-resistant and naturally antimicrobial. Adds spa-like elegance to any bathroom.",
    price: 54.99,
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=800&fit=crop"
    ],
    category: "Bathmats",
    sizes: ["Standard", "Large", "Extra Large"],
    colors: [
      { name: "Natural Bamboo", hex: "#D4B896" },
      { name: "Dark Walnut", hex: "#5D4037" }
    ],
    inStock: true,
    featured: false,
    rating: 4.5,
    reviews: 78
  },
  {
    id: "6",
    name: "Artisan Candle Collection",
    description: "Hand-poured soy wax candles with natural essential oils. Each candle burns for 50+ hours. Comes in a beautiful reusable ceramic vessel.",
    price: 38.99,
    originalPrice: 48.99,
    image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&h=800&fit=crop"
    ],
    category: "Home Decor",
    sizes: ["8oz", "12oz", "16oz"],
    colors: [
      { name: "Vanilla & Oak", hex: "#F5DEB3" },
      { name: "Lavender Fields", hex: "#9D8EC7" },
      { name: "Fresh Linen", hex: "#F0F0F0" },
      { name: "Cedar & Sage", hex: "#8B9A6B" }
    ],
    inStock: true,
    featured: true,
    rating: 4.9,
    reviews: 312
  },
  {
    id: "7",
    name: "Woven Storage Baskets",
    description: "Set of 3 handwoven seagrass baskets with cotton rope handles. Perfect for organizing blankets, toys, or laundry. Sustainably sourced materials.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&h=800&fit=crop"
    ],
    category: "Storage",
    sizes: ["Small Set", "Medium Set", "Large Set"],
    colors: [
      { name: "Natural", hex: "#D4B896" },
      { name: "White Dipped", hex: "#FFFFFF" }
    ],
    inStock: true,
    featured: false,
    rating: 4.7,
    reviews: 145
  },
  {
    id: "8",
    name: "Minimalist Wall Clock",
    description: "Scandinavian-inspired wall clock with silent quartz movement. Clean design with contrasting hands and subtle hour markers. Battery operated.",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1415604934674-561df9abf539?w=600&h=800&fit=crop"
    ],
    category: "Home Decor",
    sizes: ["10 inch", "12 inch", "14 inch"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Black", hex: "#000000" },
      { name: "Natural Wood", hex: "#D4A574" }
    ],
    inStock: true,
    featured: false,
    rating: 4.6,
    reviews: 67
  }
]

export const categories = [
  { name: "All", value: "all" },
  { name: "Apparel", value: "Apparel" },
  { name: "Rugs", value: "Rugs" },
  { name: "Home Decor", value: "Home Decor" },
  { name: "Pillows", value: "Pillows" },
  { name: "Bathmats", value: "Bathmats" },
  { name: "Storage", value: "Storage" }
]

export const priceRanges = [
  { name: "All Prices", min: 0, max: Infinity },
  { name: "Under $50", min: 0, max: 50 },
  { name: "$50 - $100", min: 50, max: 100 },
  { name: "$100 - $200", min: 100, max: 200 },
  { name: "Over $200", min: 200, max: Infinity }
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function filterProducts(
  category: string,
  priceRange: { min: number; max: number },
  searchQuery: string
): Product[] {
  return products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category
    const matchesPrice = product.price >= priceRange.min && product.price <= priceRange.max
    const matchesSearch = searchQuery === "" || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesCategory && matchesPrice && matchesSearch
  })
}

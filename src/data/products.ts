import type { PerfumeProduct } from "@/types/product";

export const products: PerfumeProduct[] = [
  {
    id: "oud-royale", slug: "oud-royale", name: "Oud Royale", tagline: "A declaration in oud.",
    description: "A rich, confident composition with a dark woody presence and warm amber depth.",
    category: "Woody", fragranceFamily: "Woody Oriental",
    topNotes: ["Bergamot", "Saffron"], heartNotes: ["Rose", "Cinnamon"], baseNotes: ["Oud", "Amber", "Cedarwood"],
    images: ["/img/images%20(1).jpg", "/img/images%20(8).jpg", "/img/images%20(21).jpg", "/img/images%20(28).jpg"], variants: [
      { id: "oud-30", size: 30, unit: "ml", price: 6490, available: true },
      { id: "oud-50", size: 50, unit: "ml", price: 8490, available: true },
      { id: "oud-100", size: 100, unit: "ml", price: 11800, available: true }
    ],
    featured: true, bestseller: true, isNew: false, occasions: ["Evening", "Special occasions", "All occasions"], intensity: "strong", accent: "#26372f"
  },
  {
    id: "amber-noir", slug: "amber-noir", name: "Amber Noir", tagline: "Warmth after dark.",
    description: "A magnetic amber fragrance shaped with vanilla, musk, and softly spiced warmth.",
    category: "Amber", fragranceFamily: "Amber Spiced",
    topNotes: ["Orange", "Pink Pepper"], heartNotes: ["Amber", "Saffron"], baseNotes: ["Vanilla", "Musk", "Cedarwood"],
    images: ["/img/images%20(8).jpg", "/img/images%20(21).jpg", "/img/images%20(22).jpg"], variants: [
      { id: "amber-30", size: 30, unit: "ml", price: 5990, available: true },
      { id: "amber-50", size: 50, unit: "ml", price: 7990, available: true },
      { id: "amber-100", size: 100, unit: "ml", price: 11200, available: true }
    ],
    featured: true, bestseller: true, isNew: true, occasions: ["Evening", "Special occasions"], intensity: "strong", accent: "#a68a5b"
  },
  {
    id: "rose-elixir", slug: "rose-elixir", name: "Rose Elixir", tagline: "Petals with a pulse.",
    description: "A contemporary floral expression balancing luminous rose with a polished woody trail.",
    category: "Floral", fragranceFamily: "Floral Woody",
    topNotes: ["Lemon", "Mandarin"], heartNotes: ["Rose", "Jasmine"], baseNotes: ["Musk", "Cedarwood"],
    images: ["/img/images%20(10).jpg", "/img/images%20(19).jpg", "/img/images%20(2).jpg"], variants: [
      { id: "rose-30", size: 30, unit: "ml", price: 5490, available: true },
      { id: "rose-50", size: 50, unit: "ml", price: 7490, available: true },
      { id: "rose-100", size: 100, unit: "ml", price: 10800, available: true }
    ],
    featured: true, bestseller: false, isNew: true, occasions: ["Office", "Everyday", "Special occasions"], intensity: "moderate", accent: "#a8b3a0"
  },
  {
    id: "velvet-musk", slug: "velvet-musk", name: "Velvet Musk", tagline: "Close, soft, unforgettable.",
    description: "A refined skin scent where airy musk meets gentle woods and powdery floral notes.",
    category: "Musk", fragranceFamily: "Musky Floral",
    topNotes: ["Pear", "Bergamot"], heartNotes: ["Iris", "Rose"], baseNotes: ["Musk", "Sandalwood", "Vanilla"],
    images: ["/img/images%20(5).jpg", "/img/images%20(29).jpg", "/img/images%20(6).jpg"], variants: [
      { id: "musk-30", size: 30, unit: "ml", price: 5290, available: true },
      { id: "musk-50", size: 50, unit: "ml", price: 7290, available: true },
      { id: "musk-100", size: 100, unit: "ml", price: 10500, available: true }
    ],
    featured: true, bestseller: true, isNew: false, occasions: ["Everyday", "Office", "All occasions"], intensity: "light", accent: "#817b70"
  },
  {
    id: "citrus-bloom", slug: "citrus-bloom", name: "Citrus Bloom", tagline: "Light that lingers.",
    description: "A bright, modern fresh fragrance with sparkling citrus and a clean aromatic finish.",
    category: "Citrus", fragranceFamily: "Fresh Citrus",
    topNotes: ["Bergamot", "Grapefruit"], heartNotes: ["Orange Blossom", "Mint"], baseNotes: ["Cedarwood", "Musk"],
    images: ["/img/images%20(25).jpg", "/img/images%20(6).jpg", "/img/images%20(20).jpg"], variants: [
      { id: "citrus-30", size: 30, unit: "ml", price: 4990, available: true },
      { id: "citrus-50", size: 50, unit: "ml", price: 6990, available: true },
      { id: "citrus-100", size: 100, unit: "ml", price: 9800, available: true }
    ],
    featured: true, bestseller: false, isNew: true, occasions: ["Everyday", "Office", "All occasions"], intensity: "light", accent: "#d9d6cc"
  },
  {
    id: "mizaj-signature", slug: "mizaj-signature", name: "Mizaj Signature", tagline: "Your invisible signature.",
    description: "Our defining composition: expressive florals, warm spice, amber, and refined woods.",
    category: "Oriental", fragranceFamily: "Warm Oriental",
    topNotes: ["Saffron", "Bergamot"], heartNotes: ["Rose", "Lavender"], baseNotes: ["Amber", "Musk", "Cedarwood"],
    images: ["/img/images%20(4).jpg", "/img/images%20(22).jpg", "/img/scene.jpg"], variants: [
      { id: "signature-30", size: 30, unit: "ml", price: 5790, available: true },
      { id: "signature-50", size: 50, unit: "ml", price: 7790, available: true },
      { id: "signature-100", size: 100, unit: "ml", price: 10900, available: true }
    ],
    featured: true, bestseller: true, isNew: false, occasions: ["Office", "Everyday", "Evening", "All occasions"], intensity: "moderate", accent: "#26372f"
  }
];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);

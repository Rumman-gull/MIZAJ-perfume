export type Variant = {
  id: string;
  size: number;
  unit: "ml";
  price: number;
  compareAtPrice?: number;
  available: boolean;
};

export type PerfumeProduct = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  fragranceFamily: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  images: string[];
  variants: Variant[];
  featured: boolean;
  bestseller: boolean;
  isNew: boolean;
  occasions: string[];
  intensity: "light" | "moderate" | "strong" | "long-lasting presence" | "";
  accent: string;
};

import type { PerfumeProduct } from "@/types/product";

export type FragranceCollection = {
  slug: string;
  title: string;
  description: string;
  character: string;
  notes: string[];
  image: string;
  categories: string[];
  familyTerms: string[];
  noteTerms: string[];
};

export const collections: FragranceCollection[] = [
  {
    slug: "woody", title: "Woody", description: "Grounded woods with a quietly compelling trail.",
    character: "Textural, composed, and enduring.", notes: ["Oud", "Cedarwood", "Sandalwood"],
    image: "/img/images%20(1).jpg", categories: ["woody"], familyTerms: ["woody"], noteTerms: ["cedarwood", "oud", "sandalwood"]
  },
  {
    slug: "amber", title: "Amber", description: "A warm glow of resin, spice, and soft sweetness.",
    character: "Enveloping warmth with a luminous edge.", notes: ["Amber", "Saffron", "Vanilla"],
    image: "/img/images%20(8).jpg", categories: ["amber"], familyTerms: ["amber"], noteTerms: ["amber"]
  },
  {
    slug: "floral", title: "Floral", description: "Expressive petals with a modern sense of balance.",
    character: "Luminous, graceful, and personal.", notes: ["Rose", "Jasmine", "Iris"],
    image: "/img/images%20(10).jpg", categories: ["floral"], familyTerms: ["floral"], noteTerms: ["rose", "jasmine", "iris"]
  },
  {
    slug: "fresh", title: "Fresh", description: "Bright citrus and clean aromatic facets for an open-air feeling.",
    character: "Clear, energetic, and easy to wear.", notes: ["Bergamot", "Grapefruit", "Mint"],
    image: "/img/images%20(25).jpg", categories: ["citrus"], familyTerms: ["fresh"], noteTerms: ["bergamot", "grapefruit", "mint", "lemon"]
  },
  {
    slug: "oriental", title: "Oriental", description: "Spice, florals, and woods in a richly layered composition.",
    character: "Expressive, warm, and distinctive.", notes: ["Saffron", "Rose", "Oud"],
    image: "/img/images%20(21).jpg", categories: ["oriental"], familyTerms: ["oriental"], noteTerms: ["saffron", "oud"]
  },
  {
    slug: "citrus", title: "Citrus", description: "Sparkling peel and green facets with a polished finish.",
    character: "Vibrant, bright, and refreshing.", notes: ["Orange", "Mandarin", "Bergamot"],
    image: "/img/images%20(22).jpg", categories: ["citrus"], familyTerms: ["citrus"], noteTerms: ["orange", "mandarin", "bergamot", "grapefruit", "lemon"]
  }
];

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function getCollectionProducts(collection: FragranceCollection, catalog: PerfumeProduct[]) {
  return catalog.filter((product) => {
    const category = product.category.toLowerCase();
    const family = product.fragranceFamily.toLowerCase();
    const notes = [...product.topNotes, ...product.heartNotes, ...product.baseNotes].map((note) => note.toLowerCase());
    return collection.categories.includes(category)
      || collection.familyTerms.some((term) => family.includes(term))
      || collection.noteTerms.some((term) => notes.includes(term));
  });
}

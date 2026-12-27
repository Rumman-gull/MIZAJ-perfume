import type { PerfumeProduct } from "@/types/product";

export type DiscoveryAnswers = {
  family: string;
  mood: string;
  occasion: string;
  intensity: string;
  notes: string[];
};

export type DiscoveryResult = {
  product: PerfumeProduct;
  score: number;
  reasons: string[];
  approximate: boolean;
};

const familyAliases: Record<string, string[]> = {
  Woody: ["woody"],
  Fresh: ["fresh", "citrus"],
  Floral: ["floral"],
  Sweet: ["vanilla", "amber"],
  Spicy: ["spice", "saffron", "cinnamon", "pepper"],
  Oriental: ["oriental"],
  Musky: ["musk"],
  Citrus: ["citrus", "bergamot", "lemon", "orange", "grapefruit", "mandarin"]
};

const moodNotes: Record<string, string[]> = {
  "Fresh and energetic": ["bergamot", "lemon", "orange", "grapefruit", "mint"],
  "Warm and comforting": ["amber", "vanilla", "sandalwood"],
  "Deep and mysterious": ["oud", "musk", "cedarwood"],
  "Elegant and romantic": ["rose", "jasmine", "iris"],
  "Bold and powerful": ["oud", "saffron", "cinnamon", "pink pepper"]
};

function normalizedNotes(product: PerfumeProduct) {
  return [...product.topNotes, ...product.heartNotes, ...product.baseNotes].map((note) => note.toLowerCase());
}

export function recommendFragrance(answers: DiscoveryAnswers, catalog: PerfumeProduct[]): DiscoveryResult | null {
  if (!catalog.length) return null;

  const scored = catalog.map((product) => {
    const notes = normalizedNotes(product);
    const familyTerms = familyAliases[answers.family] || [answers.family.toLowerCase()];
    const familyMatch = familyTerms.some((term) =>
      product.category.toLowerCase().includes(term)
      || product.fragranceFamily.toLowerCase().includes(term)
      || notes.some((note) => note.includes(term))
    );
    const moodMatch = (moodNotes[answers.mood] || []).some((note) => notes.includes(note));
    const occasionMatch = product.occasions.includes(answers.occasion) || product.occasions.includes("All occasions");
    const intensityMatch = product.intensity === answers.intensity;
    const noteMatches = answers.notes.filter((note) => notes.includes(note.toLowerCase()));
    const reasons = [
      ...(familyMatch ? [`Its ${product.fragranceFamily.toLowerCase()} profile connects with your ${answers.family.toLowerCase()} preference.`] : []),
      ...(moodMatch ? [`Its notes suit the ${answers.mood.toLowerCase()} mood you chose.`] : []),
      ...(occasionMatch ? [`It is listed for ${answers.occasion.toLowerCase()} wear.`] : []),
      ...(intensityMatch ? [`Its ${product.intensity} character matches your preferred intensity.`] : []),
      ...(noteMatches.length ? [`It includes ${noteMatches.join(" and ")} from your preferred notes.`] : [])
    ];
    const score = Number(familyMatch) * 4 + Number(moodMatch) * 2 + Number(occasionMatch) + Number(intensityMatch) + noteMatches.length * 2;
    return { product, score, reasons };
  }).sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name));

  const top = scored[0];
  return {
    ...top,
    reasons: top.reasons.length ? top.reasons : ["This is the closest available match in the current sample collection."],
    approximate: top.score < 4
  };
}

export type JournalArticle = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  readingTime: string;
  paragraphs: string[];
};

export const articles: JournalArticle[] = [
  {
    slug: "reading-the-fragrance-pyramid",
    title: "A Guide to the Fragrance Pyramid",
    category: "Fragrance Knowledge",
    excerpt: "An introduction to the changing layers that shape a fragrance over time.",
    image: "/img/images%20(22).jpg",
    readingTime: "4 min read",
    paragraphs: [
      "A fragrance is often described in three layers: top, heart, and base. The pyramid is a helpful way to talk about a scent's evolution, rather than a strict timeline that feels the same on every skin.",
      "Top notes create the opening impression. Citrus and aromatic notes are common examples. As that first impression softens, the heart notes take focus and give the fragrance much of its character.",
      "Base notes form the deeper impression that remains. Woods, amber, musk, and vanilla are familiar examples. The balance between all three layers is what gives a composition its individual shape."
    ]
  },
  {
    slug: "the-presence-of-woods",
    title: "The Quiet Presence of Woods",
    category: "Fragrance Notes",
    excerpt: "From dry cedar facets to the depth of oud, woods bring structure to a scent.",
    image: "/img/images%20(1).jpg",
    readingTime: "3 min read",
    paragraphs: [
      "Woody notes can feel dry, polished, smoky, or softly creamy. Their character depends on the surrounding notes and the way a perfumer balances a composition.",
      "Cedarwood is often associated with a crisp, pencil-like dryness, while sandalwood can suggest a smoother, softer texture. Oud is known for a more complex profile that can feel dark, resinous, or leathery.",
      "These are broad scent descriptions, not guarantees of how every formula will smell. Sampling on skin is the best way to explore a fragrance."
    ]
  },
  {
    slug: "warmth-of-amber",
    title: "Finding Warmth in Amber",
    category: "The Art of Perfume",
    excerpt: "Amber accords create a feeling of warmth through carefully layered materials.",
    image: "/img/images%20(8).jpg",
    readingTime: "3 min read",
    paragraphs: [
      "In modern perfumery, amber is a style of accord rather than a single ingredient. It can combine balsamic, sweet, resinous, and softly spiced impressions.",
      "Paired with florals, amber can feel luminous. With woods and musk, it can become more intimate and enveloping. Small changes in balance make a large difference to the final character.",
      "Think of amber as an atmosphere: warm, rounded, and adaptable to the story around it."
    ]
  },
  {
    slug: "choosing-a-personal-scent",
    title: "Choosing a Scent That Feels Like You",
    category: "Lifestyle",
    excerpt: "A thoughtful way to explore fragrance families, moods, and everyday rituals.",
    image: "/img/images%20(25).jpg",
    readingTime: "4 min read",
    paragraphs: [
      "Start with the fragrances and textures you already enjoy. Fresh citrus, soft florals, familiar woods, or warm sweetness can each offer a useful starting point.",
      "Try a fragrance on skin and give it time to evolve. The opening can be very different from the scent that settles in later, so a first impression is only one part of the experience.",
      "There is no single correct way to wear a fragrance. Let the choice fit your own preferences, setting, and sense of occasion."
    ]
  }
];

export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);

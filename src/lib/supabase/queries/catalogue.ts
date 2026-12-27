import type { PerfumeProduct, Variant } from "@/types/product";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/supabase/types";

type LiveProduct = Database["public"]["Tables"]["products"]["Row"];
type LiveCategory = Database["public"]["Tables"]["categories"]["Row"];
type LiveVariant = Database["public"]["Views"]["public_product_variants"]["Row"];
type LiveNote = Database["public"]["Tables"]["fragrance_notes"]["Row"];
type LiveProductNote = Database["public"]["Tables"]["product_notes"]["Row"];

export type LiveCollection = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
};

const fallbackImages = [
  "/img/images%20(22).jpg",
  "/img/images%20(25).jpg",
  "/img/scene.jpg"
];

function resolveImageUrl(imageUrl: string | null, index = 0) {
  if (!imageUrl) return fallbackImages[index % fallbackImages.length];
  if (/^https?:\/\//i.test(imageUrl)) return imageUrl;
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!baseUrl) return fallbackImages[index % fallbackImages.length];
  return `${baseUrl}/storage/v1/object/public/mizaj-media/${imageUrl.replace(/^\/+/, "")}`;
}

async function fetchCategories() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id,name,slug,description,image_url,is_active,sort_order,created_at")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return (data ?? []) as LiveCategory[];
}

async function fetchNotes(productIds: string[]) {
  if (!productIds.length) return { relations: [] as LiveProductNote[], notes: [] as LiveNote[] };
  const supabase = await createClient();
  const { data: relations, error: relationsError } = await supabase
    .from("product_notes")
    .select("product_id,fragrance_note_id,note_type,sort_order")
    .in("product_id", productIds)
    .order("sort_order");
  if (relationsError) throw relationsError;
  const typedRelations = (relations ?? []) as LiveProductNote[];
  const noteIds = Array.from(new Set(typedRelations.map((relation) => relation.fragrance_note_id)));
  if (!noteIds.length) return { relations: typedRelations, notes: [] as LiveNote[] };
  const { data: notes, error: notesError } = await supabase
    .from("fragrance_notes")
    .select("id,name,slug,description,image_url,created_at")
    .in("id", noteIds);
  if (notesError) throw notesError;
  return { relations: typedRelations, notes: (notes ?? []) as LiveNote[] };
}

async function fetchVariants(productIds: string[]) {
  if (!productIds.length) return [] as LiveVariant[];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("public_product_variants")
    .select("id,product_id,size_ml,price,compare_at_price,in_stock,is_active")
    .in("product_id", productIds)
    .eq("is_active", true)
    .order("size_ml");
  if (error) throw error;
  return (data ?? []) as LiveVariant[];
}

function mapVariant(variant: LiveVariant): Variant {
  return {
    id: variant.id,
    size: variant.size_ml,
    unit: "ml",
    price: variant.price,
    compareAtPrice:
      variant.compare_at_price !== null && variant.compare_at_price > variant.price
        ? variant.compare_at_price
        : undefined,
    available: variant.is_active && variant.in_stock
  };
}

async function mapProducts(
  products: LiveProduct[],
  categories: LiveCategory[]
): Promise<PerfumeProduct[]> {
  const productIds = products.map((product) => product.id);
  const [variants, noteData] = await Promise.all([
    fetchVariants(productIds),
    fetchNotes(productIds)
  ]);
  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const noteById = new Map(noteData.notes.map((note) => [note.id, note]));

  return products.map((product) => {
    const category = product.category_id ? categoryById.get(product.category_id) : undefined;
    const topNotes: string[] = [];
    const heartNotes: string[] = [];
    const baseNotes: string[] = [];
    noteData.relations
      .filter((relation) => relation.product_id === product.id)
      .forEach((relation) => {
        const note = noteById.get(relation.fragrance_note_id);
        if (!note) return;
        if (relation.note_type === "top") topNotes.push(note.name);
        if (relation.note_type === "middle") heartNotes.push(note.name);
        if (relation.note_type === "base") baseNotes.push(note.name);
      });
    return {
      id: product.id,
      slug: product.slug,
      name: product.name,
      tagline: product.brand ? `${product.brand} fragrance` : "",
      description: product.description ?? "",
      category: category?.name ?? "",
      fragranceFamily: category?.name ?? "",
      topNotes,
      heartNotes,
      baseNotes,
      images: [resolveImageUrl(product.image_url)],
      variants: variants
        .filter((variant) => variant.product_id === product.id)
        .map(mapVariant),
      featured: product.is_featured,
      bestseller: false,
      isNew: false,
      occasions: [],
      intensity: "",
      accent: "#26372f"
    };
  });
}

export async function getActiveProducts(): Promise<PerfumeProduct[]> {
  const supabase = await createClient();
  const [{ data: products, error }, categories] = await Promise.all([
    supabase
      .from("products")
      .select("id,category_id,name,slug,description,brand,base_price,image_url,is_active,is_featured,sort_order,created_at,updated_at")
      .eq("is_active", true)
      .order("sort_order"),
    fetchCategories()
  ]);
  if (error) throw error;
  return mapProducts((products ?? []) as LiveProduct[], categories);
}

export async function getActiveProductBySlug(slug: string): Promise<PerfumeProduct | null> {
  const supabase = await createClient();
  const [{ data: products, error }, categories] = await Promise.all([
    supabase
      .from("products")
      .select("id,category_id,name,slug,description,brand,base_price,image_url,is_active,is_featured,sort_order,created_at,updated_at")
      .eq("is_active", true)
      .eq("slug", slug)
      .limit(1),
    fetchCategories()
  ]);
  if (error) throw error;
  const product = ((products ?? []) as LiveProduct[])[0];
  if (!product) return null;
  const mapped = await mapProducts([product], categories);
  return mapped[0] ?? null;
}

export async function getFeaturedProducts(limit = 6): Promise<PerfumeProduct[]> {
  const products = await getActiveProducts();
  return products.filter((product) => product.featured).slice(0, limit);
}

export async function getActiveCollections(): Promise<LiveCollection[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("collections")
    .select("id,name,slug,description,image_url,is_active,sort_order")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return (data ?? []).map((collection) => ({
    id: collection.id,
    name: collection.name,
    slug: collection.slug,
    description: collection.description,
    imageUrl: resolveImageUrl(collection.image_url)
  }));
}

export async function getActiveCollectionBySlug(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("collections")
    .select("id,name,slug,description,image_url,is_active,sort_order")
    .eq("is_active", true)
    .eq("slug", slug)
    .limit(1);
  if (error) throw error;
  const collection = data?.[0];
  if (!collection) return null;
  return {
    id: collection.id,
    name: collection.name,
    slug: collection.slug,
    description: collection.description,
    imageUrl: resolveImageUrl(collection.image_url)
  };
}

export async function getProductsByCollectionSlug(slug: string): Promise<PerfumeProduct[]> {
  const supabase = await createClient();
  const collection = await getActiveCollectionBySlug(slug);
  if (!collection) return [];
  const { data: links, error } = await supabase
    .from("product_collections")
    .select("product_id,collection_id")
    .eq("collection_id", collection.id);
  if (error) throw error;
  const productIds = (links ?? []).map((link) => link.product_id);
  if (!productIds.length) return [];
  const products = await getActiveProducts();
  return products.filter((product) => productIds.includes(product.id));
}

"use client";

import type { PerfumeProduct } from "@/types/product";
import { createClient } from "@/lib/supabase/client";

export type SyncedCartItem = {
  variantId: string;
  quantity: number;
  product: PerfumeProduct;
};

export async function getAuthenticatedUserId() {
  const supabase = createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return data.user.id;
}

async function resolveProducts(variantIds: string[]): Promise<SyncedCartItem[]> {
  if (!variantIds.length) return [];
  const supabase = createClient();
  const { data: variants, error: variantError } = await supabase
    .from("public_product_variants")
    .select("id,product_id,size_ml,price,compare_at_price,in_stock,is_active")
    .in("id", variantIds);
  if (variantError) throw variantError;

  const publicVariants = variants ?? [];
  const productIds = Array.from(new Set(publicVariants.map((variant) => variant.product_id)));
  if (!productIds.length) return [];

  const [productsResult, categoriesResult] = await Promise.all([
    supabase
      .from("products")
      .select("id,name,slug,description,brand,category_id,image_url,is_active,is_featured")
      .in("id", productIds)
      .eq("is_active", true),
    supabase
      .from("categories")
      .select("id,name")
      .eq("is_active", true)
  ]);
  if (productsResult.error) throw productsResult.error;
  if (categoriesResult.error) throw categoriesResult.error;

  const categoryNames = new Map((categoriesResult.data ?? []).map((category) => [category.id, category.name]));
  return (publicVariants
    .filter((variant) => variant.is_active)
    .map((variant) => {
      const product = (productsResult.data ?? []).find((entry) => entry.id === variant.product_id);
      if (!product) return null;
      const category = product.category_id ? categoryNames.get(product.category_id) ?? "" : "";
      const imageUrl = product.image_url
        ? /^https?:\/\//i.test(product.image_url)
          ? product.image_url
          : `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/mizaj-media/${product.image_url.replace(/^\/+/, "")}`
        : "/img/images%20(22).jpg";
      const mappedProduct: PerfumeProduct = {
        id: product.id,
        slug: product.slug,
        name: product.name,
        tagline: product.brand ? `${product.brand} fragrance` : "",
        description: product.description ?? "",
        category,
        fragranceFamily: category,
        topNotes: [],
        heartNotes: [],
        baseNotes: [],
        images: [imageUrl],
        variants: [{
          id: variant.id,
          size: variant.size_ml,
          unit: "ml",
          price: variant.price,
          compareAtPrice: variant.compare_at_price && variant.compare_at_price > variant.price
            ? variant.compare_at_price
            : undefined,
          available: variant.is_active && variant.in_stock
        }],
        featured: product.is_featured,
        bestseller: false,
        isNew: false,
        occasions: [],
        intensity: "",
        accent: "#26372f"
      };
      return { variantId: variant.id, quantity: 1, product: mappedProduct };
    })
    .filter((item): item is SyncedCartItem => item !== null));
}

async function ensureCart(userId: string) {
  const supabase = createClient();
  const { data: existing, error: existingError } = await supabase
    .from("carts")
    .select("id")
    .eq("user_id", userId)
    .maybeSingle();
  if (existingError) throw existingError;
  if (existing) return existing.id;

  const { data: created, error: createError } = await supabase
    .from("carts")
    .insert({ user_id: userId })
    .select("id")
    .single();
  if (createError) throw createError;
  return created.id;
}

export async function mergeAndGetCart(userId: string, guestItems: SyncedCartItem[]) {
  const supabase = createClient();
  const cartId = await ensureCart(userId);
  const { data: serverRows, error: readError } = await supabase
    .from("cart_items")
    .select("variant_id,quantity")
    .eq("cart_id", cartId);
  if (readError) throw readError;

  const merged = new Map<string, number>();
  for (const row of serverRows ?? []) {
    merged.set(row.variant_id, Math.min(99, Math.max(1, row.quantity)));
  }
  for (const item of guestItems) {
    const quantity = Math.min(99, (merged.get(item.variantId) ?? 0) + item.quantity);
    merged.set(item.variantId, quantity);
  }

  const validVariantIds = Array.from(merged.keys());
  const resolved = await resolveProducts(validVariantIds);
  const valid = new Map(resolved.map((item) => [item.variantId, item.product]));
  const finalRows = Array.from(merged.entries())
    .filter(([variantId]) => valid.has(variantId))
    .map(([variant_id, quantity]) => ({ cart_id: cartId, variant_id, quantity }));

  const { error: clearError } = await supabase
    .from("cart_items")
    .delete()
    .eq("cart_id", cartId);
  if (clearError) throw clearError;
  if (finalRows.length) {
    const { error: insertError } = await supabase
      .from("cart_items")
      .insert(finalRows);
    if (insertError) throw insertError;
  }

  return resolved
    .filter((item) => merged.has(item.variantId))
    .map((item) => ({ ...item, quantity: merged.get(item.variantId) ?? 1 }));
}

export async function replaceAuthenticatedCart(userId: string, items: SyncedCartItem[]) {
  const supabase = createClient();
  const cartId = await ensureCart(userId);
  const resolved = await resolveProducts(items.map((item) => item.variantId));
  const availableIds = new Set(resolved.map((item) => item.variantId));
  const finalRows = items
    .filter((item) => availableIds.has(item.variantId))
    .map((item) => ({
      cart_id: cartId,
      variant_id: item.variantId,
      quantity: Math.min(99, Math.max(1, item.quantity))
    }));

  const { error: clearError } = await supabase
    .from("cart_items")
    .delete()
    .eq("cart_id", cartId);
  if (clearError) throw clearError;
  if (finalRows.length) {
    const { error: insertError } = await supabase
      .from("cart_items")
      .insert(finalRows);
    if (insertError) throw insertError;
  }

  const quantityByVariant = new Map(items.map((item) => [item.variantId, item.quantity]));
  return resolved
    .filter((item) => availableIds.has(item.variantId))
    .map((item) => ({ ...item, quantity: quantityByVariant.get(item.variantId) ?? 1 }));
}

async function ensureWishlist(userId: string) {
  const supabase = createClient();
  const { data: existing, error: existingError } = await supabase
    .from("wishlists")
    .select("id")
    .eq("user_id", userId)
    .maybeSingle();
  if (existingError) throw existingError;
  if (existing) return existing.id;
  const { data: created, error: createError } = await supabase
    .from("wishlists")
    .insert({ user_id: userId })
    .select("id")
    .single();
  if (createError) throw createError;
  return created.id;
}

export async function mergeAndGetWishlist(userId: string, guestSlugs: string[]) {
  const supabase = createClient();
  const wishlistId = await ensureWishlist(userId);
  const { data: serverRows, error: readError } = await supabase
    .from("wishlist_items")
    .select("product_id")
    .eq("wishlist_id", wishlistId);
  if (readError) throw readError;

  const serverProductIds = new Set((serverRows ?? []).map((row) => row.product_id));
  let slugProducts: Array<{ id: string; slug: string }> = [];
  if (guestSlugs.length) {
    const { data: guestProducts, error: guestError } = await supabase
      .from("products")
      .select("id,slug")
      .in("slug", guestSlugs)
      .eq("is_active", true);
    if (guestError) throw guestError;
    slugProducts = guestProducts ?? [];
  }

  const allIds = new Set(serverProductIds);
  for (const product of slugProducts) allIds.add(product.id);

  const { data: serverProducts, error: serverProductsError } = await supabase
    .from("products")
    .select("id,slug")
    .in("id", Array.from(allIds))
    .eq("is_active", true);
  if (serverProductsError) throw serverProductsError;

  const validIds = new Set((serverProducts ?? []).map((product) => product.id));
  const finalRows = Array.from(validIds).map((product_id) => ({ wishlist_id: wishlistId, product_id }));
  const { error: clearError } = await supabase
    .from("wishlist_items")
    .delete()
    .eq("wishlist_id", wishlistId);
  if (clearError) throw clearError;
  if (finalRows.length) {
    const { error: insertError } = await supabase
      .from("wishlist_items")
      .insert(finalRows);
    if (insertError) throw insertError;
  }
  return (serverProducts ?? []).map((product) => product.slug);
}

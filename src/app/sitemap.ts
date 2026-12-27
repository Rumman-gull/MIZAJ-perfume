import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { getActiveCollections, getActiveProducts } from "@/lib/supabase/queries/catalogue";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredUrl) return [];

  const baseUrl = new URL(configuredUrl);
  const [products, collections] = await Promise.all([
    getActiveProducts(),
    getActiveCollections()
  ]);
  const paths = [
    "/", "/experience", "/shop", "/collections", "/about", "/our-notes", "/contact", "/discover", "/journal", "/faq",
    "/privacy-policy", "/shipping-policy", "/returns", "/terms",
    ...products.map((product) => `/shop/${product.slug}`),
    ...collections.map((collection) => `/collections/${collection.slug}`),
    ...articles.map((article) => `/journal/${article.slug}`)
  ];

  return paths.map((path) => ({ url: new URL(path, baseUrl).toString(), lastModified: new Date() }));
}

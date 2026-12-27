import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getActiveProductBySlug, getActiveProducts } from "@/lib/supabase/queries/catalogue";
import ProductDetail from "@/components/ProductDetail";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getActiveProductBySlug(slug);
  return product ? { title: `${product.name} — Mizaj Perfume`, description: product.description } : { title: "Perfume Not Found" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getActiveProductBySlug(slug);
  if (!product) notFound();
  const products = await getActiveProducts();
  const related = products.filter((item) =>
    item.id !== product.id &&
    (item.category === product.category ||
      item.fragranceFamily === product.fragranceFamily ||
      item.baseNotes.some((note) => product.baseNotes.includes(note)))
  ).slice(0, 3);
  return <ProductDetail product={product} related={related} />;
}

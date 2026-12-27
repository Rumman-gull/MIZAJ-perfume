import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import {
  getActiveCollections,
  getActiveCollectionBySlug,
  getProductsByCollectionSlug
} from "@/lib/supabase/queries/catalogue";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getActiveCollectionBySlug(slug);
  return collection ? { title: `${collection.name} Fragrances — Mizaj`, description: collection.description ?? undefined } : { title: "Collection not found" };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = await getActiveCollectionBySlug(slug);
  if (!collection) notFound();
  const [items, collections] = await Promise.all([
    getProductsByCollectionSlug(slug),
    getActiveCollections()
  ]);
  const related = collections.filter((item) => item.slug !== collection.slug).slice(0, 3);

  return (
    <main>
      <header className="collection-hero">
        <Image src={collection.imageUrl ?? "/img/images%20(22).jpg"} alt={`Conceptual ${collection.name.toLowerCase()} fragrance imagery`} fill loading="eager" fetchPriority="high" sizes="100vw" />
        <div><p>THE {collection.name.toUpperCase()} COLLECTION</p><h1>{collection.name}</h1><span>{collection.description ?? "Explore this Mizaj collection."}</span></div>
      </header>
      <section className="collection-intro">
        <div><p className="story-kicker">COLLECTION</p><h2>{collection.description ?? `Explore ${collection.name} fragrances.`}</h2></div>
        <div><p>Browse the fragrances in this live collection.</p><p className="concept-disclosure">Collection descriptions come from the Mizaj catalogue.</p></div>
      </section>
      <section className="page-shell collection-products">
        <div className="shop-toolbar"><div><p>{items.length} fragrances</p><h2>{collection.name} expressions</h2></div><Link className="text-button" href="/collections">All collections ↗</Link></div>
        {items.length ? <div className="shop-grid">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>No fragrances are linked yet</h2><p>This collection is active, but there are no active products in it.</p></div>}
      </section>
      <section className="related-collections">
        <p className="story-kicker">KEEP EXPLORING</p>
        <div>{related.map((item) => <Link key={item.slug} href={`/collections/${item.slug}`}>{item.name} <span>↗</span></Link>)}</div>
      </section>
    </main>
  );
}

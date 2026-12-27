import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getActiveCollections, getActiveProducts } from "@/lib/supabase/queries/catalogue";

export const metadata: Metadata = {
  title: "Fragrance Families — Mizaj Perfume",
  description: "Explore the woody, amber, floral, fresh, oriental, and citrus fragrance families in the Mizaj sample collection."
};

export default async function CollectionsPage() {
  const [collections, products] = await Promise.all([
    getActiveCollections(),
    getActiveProducts()
  ]);
  return (
    <main>
      <header className="collection-directory-hero">
        <p>THE MIZAJ COLLECTIONS</p>
        <h1>Find your<br />fragrance family.</h1>
        <span>Explore the moods and materials that shape each scent.</span>
      </header>
      <section className="collection-directory">
        <div className="collection-directory-grid">
          {collections.map((collection) => {
            const count = products.filter((product) => product.category === collection.name).length;
            return (
              <Link key={collection.slug} href={`/collections/${collection.slug}`} className="collection-tile">
                <div className="collection-tile-image"><Image src={collection.imageUrl ?? "/img/images%20(22).jpg"} alt={`Conceptual ${collection.name.toLowerCase()} fragrance imagery`} fill sizes="(max-width:720px) 100vw, 33vw" /><span>{String(count).padStart(2, "0")} FRAGRANCES</span></div>
                <div><h2>{collection.name}</h2><p>{collection.description ?? "Explore this Mizaj collection."}</p><span className="text-button">Explore family ↗</span></div>
              </Link>
            );
          })}
        </div>
      <p className="concept-disclosure">Collection artwork is conceptual fragrance imagery. Product packaging may differ.</p>
      </section>
    </main>
  );
}

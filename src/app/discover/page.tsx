import type { Metadata } from "next";
import DiscoveryFinder from "@/components/DiscoveryFinder";
import { getActiveProducts } from "@/lib/supabase/queries/catalogue";

export const metadata: Metadata = {
  title: "Discover Your Scent — Mizaj Perfume",
  description: "Explore fragrance families, moods, occasions, and notes to find a Mizaj fragrance that suits your preferences."
};

export default async function DiscoverPage() {
  const products = await getActiveProducts();
  return (
    <main>
      <section className="discover-hero">
        <p>THE MIZAJ FRAGRANCE FINDER</p>
        <h1>Discover<br />Your Scent.</h1>
        <span>Every personality has a fragrance. Find the one that speaks your language.</span>
      </section>
      <section className="discover-content">
        <DiscoveryFinder products={products} />
      </section>
    </main>
  );
}

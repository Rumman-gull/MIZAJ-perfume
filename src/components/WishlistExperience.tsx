"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useMizajStore } from "@/store/mizaj-store";
import type { PerfumeProduct } from "@/types/product";
import { Button } from "@/components/ui/button";

export default function WishlistExperience({ products }: { products: PerfumeProduct[] }) {
  const wishlist = useMizajStore((state) => state.wishlist);
  const items = products.filter((product) => wishlist.includes(product.slug));

  return (
    <main className="page-shell atelier-wishlist-page">
      <h1>Wishlist</h1>
      {items.length ? (
        <div className="wish-grid">
          {items.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No saved fragrances.</h2>
          <Button asChild><Link href="/shop">Discover the Collection</Link></Button>
        </div>
      )}
    </main>
  );
}

"use client";

import { useState } from "react";
import type { PerfumeProduct } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import { Input } from "@/components/ui/input";

export default function SearchCatalog({ products }: { products: PerfumeProduct[] }) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const results = normalized ? products.filter((product) =>
    [product.name, product.category, product.fragranceFamily, ...product.topNotes, ...product.heartNotes, ...product.baseNotes]
      .join(" ")
      .toLowerCase()
      .includes(normalized)
  ) : [];
  return (
    <main className="page-shell atelier-search-page">
      <h1>Search</h1>
      <Input className="h-14 mb-10 rounded-none border-x-0 border-t-0 px-0 text-2xl" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search fragrances, families or notes" aria-label="Search perfumes" />
      <p>{query ? `${results.length} results` : "Enter a fragrance, family or note."}</p>
      {query && (results.length ? <div className="shop-grid">{results.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>No fragrances found</h2><p>Try another search.</p></div>)}
    </main>
  );
}

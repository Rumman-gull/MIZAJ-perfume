"use client";

import { useMemo, useState } from "react";
import type { PerfumeProduct } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function ShopCatalog({ products }: { products: PerfumeProduct[] }) {
  const [category, setCategory] = useState("All");
  const [family, setFamily] = useState("All");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("all");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const categories = ["All", ...Array.from(new Set(products.map((product) => product.category).filter(Boolean)))];
  const families = ["All", ...Array.from(new Set(products.map((product) => product.fragranceFamily).filter(Boolean)))];
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const ceiling = maxPrice === "all" ? Infinity : Number(maxPrice);
    const items = products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesFamily = family === "All" || product.fragranceFamily === family;
      const matchesSearch = !query || [product.name, product.category, product.fragranceFamily, ...product.topNotes, ...product.heartNotes, ...product.baseNotes].join(" ").toLowerCase().includes(query);
      const matchesPrice = product.variants.some((variant) => variant.available && variant.price <= ceiling);
      const matchesAvailability = !availableOnly || product.variants.some((variant) => variant.available);
      return matchesCategory && matchesFamily && matchesSearch && matchesPrice && matchesAvailability;
    });
    const price = (product: PerfumeProduct) => {
      const prices = product.variants.filter((variant) => variant.available).map((variant) => variant.price);
      return prices.length ? Math.min(...prices) : Infinity;
    };
    if (sort === "low") items.sort((a, b) => price(a) - price(b));
    if (sort === "high") items.sort((a, b) => price(b) - price(a));
    if (sort === "name") items.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "best") items.sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
    if (sort === "new") items.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    return items;
  }, [category, family, search, maxPrice, availableOnly, sort, products]);

  const clearFilters = () => {
    setCategory("All");
    setFamily("All");
    setSearch("");
    setMaxPrice("all");
    setAvailableOnly(false);
    setSort("featured");
  };

  return (
    <main className="atelier-shop-page">
      <header className="shop-hero atelier-shop-hero"><p className="atelier-eyebrow">MIZAJ · THE SCENT ATELIER</p><h1>The fragrance collection.</h1><span>Explore by character, note, or the mood you want to carry.</span></header>
      <section className="page-shell">
        <div className="shop-toolbar atelier-shop-toolbar">
          <Label className="shop-search">Search fragrances<Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, family, or note" /></Label>
          <div className="shop-selects">
            <Label>Fragrance family
              <Select value={family} onValueChange={setFamily}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{families.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select>
            </Label>
            <Label>Price
              <Select value={maxPrice} onValueChange={setMaxPrice}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{[["all","Any price"],["7000","Up to Rs. 7,000"],["9000","Up to Rs. 9,000"],["12000","Up to Rs. 12,000"]].map(([value,label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select>
            </Label>
            <Label>Sort
              <Select value={sort} onValueChange={setSort}><SelectTrigger aria-label="Sort perfumes"><SelectValue /></SelectTrigger><SelectContent>{[["featured","Featured"],["low","Price: Low to High"],["high","Price: High to Low"],["name","Alphabetical"]].map(([value,label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select>
            </Label>
          </div>
        </div>
        <div className="shop-filter-bottom atelier-shop-filter-bottom">
          <div className="filter-row" aria-label="Filter by category">{categories.map((item) => <Button key={item} type="button" variant={category === item ? "default" : "outline"} size="sm" onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</Button>)}</div>
          <label className="availability-filter"><Checkbox checked={availableOnly} onCheckedChange={(checked) => setAvailableOnly(checked === true)} /> Available sizes only</label>
        </div>
        <div className="shop-count"><p>{filtered.length} fragrances</p><Button variant="link" type="button" onClick={clearFilters}>Clear filters</Button></div>
        {filtered.length ? <div className="shop-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>{products.length ? "No fragrances found" : "The collection is being prepared"}</h2><p>{products.length ? "Try changing the search or filters." : "Please check back soon."}</p>{products.length > 0 && <Button type="button" onClick={clearFilters}>Clear filters</Button>}</div>}
        <p className="concept-disclosure">Live catalogue pricing and fragrance details are provided by Mizaj. Images are conceptual mood imagery where shown.</p>
      </section>
    </main>
  );
}

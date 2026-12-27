"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart } from "lucide-react";
import type { PerfumeProduct } from "@/types/product";
import { useMizajStore } from "@/store/mizaj-store";
import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ProductDetail({ product, related = [] }: { product: PerfumeProduct; related?: PerfumeProduct[] }) {
  const [variantId, setVariantId] = useState(product.variants.find((item) => item.available)?.id ?? product.variants[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);
  const { addToCart, toggleWishlist, wishlist } = useMizajStore();
  const variant = product.variants.find((item) => item.id === variantId) ?? product.variants[0];
  const liked = wishlist.includes(product.slug);
  const accords = [
    { label: "TOP NOTES", notes: product.topNotes },
    { label: "HEART NOTES", notes: product.heartNotes },
    { label: "BASE NOTES", notes: product.baseNotes }
  ];

  return (
    <main className="atelier-product-detail">
      <section className="page-shell detail-grid">
        <div className="atelier-product-gallery">
          <div className="detail-image">
            <Image src={product.images[imageIndex]} alt={`Conceptual fragrance image ${imageIndex + 1} for ${product.name}`} fill loading="eager" fetchPriority="high" sizes="(max-width:720px) 100vw, 55vw" />
            <span className="image-disclaimer">CONCEPT IMAGE</span>
          </div>
          <div className="gallery-thumbnails" aria-label="Fragrance image gallery">
            {product.images.map((image, index) => (
              <Button type="button" key={image} variant="outline" className={`atelier-gallery-thumbnail${index === imageIndex ? " is-active" : ""}`} onClick={() => setImageIndex(index)} aria-label={`Show fragrance image ${index + 1}`} aria-pressed={index === imageIndex}>
                <Image src={image} alt="" width={100} height={120} />
              </Button>
            ))}
          </div>
        </div>
        <div className="detail-copy">
          <p>{product.category} · {product.fragranceFamily}</p>
          <h1>{product.name}</h1>
          <p className="tagline">{product.tagline}</p>
          <p>{product.description}</p>
          <p className="concept-disclosure">Conceptual fragrance imagery is used for mood; product packaging may differ.</p>
          <Badge variant={variant?.available ? "secondary" : "outline"}>
            {variant ? variant.available ? "In stock" : "Out of stock" : "Availability unavailable"}
          </Badge>
          <div className="detail-notes">
            <p><strong>Top:</strong> {product.topNotes.join(", ")}</p>
            <p><strong>Heart:</strong> {product.heartNotes.join(", ")}</p>
            <p><strong>Base:</strong> {product.baseNotes.join(", ")}</p>
          </div>
          <fieldset style={{ border: 0, padding: 0 }}>
            <legend>Size</legend>
            <div className="size-row">
              {product.variants.map((item) => (
                <Button
                  type="button"
                  key={item.id}
                  variant={item.id === variantId ? "default" : "outline"}
                  onClick={() => setVariantId(item.id)}
                  disabled={!item.available}
                  aria-pressed={item.id === variantId}
                >
                  {item.size} ml
                </Button>
              ))}
            </div>
          </fieldset>
          <div className="atelier-detail-price">
            {variant?.compareAtPrice && variant.compareAtPrice > variant.price && <del>Rs. {variant.compareAtPrice.toLocaleString("en-PK")}</del>}
            <strong>{variant ? `Rs. ${variant.price.toLocaleString("en-PK")}` : "Price unavailable"}</strong>
          </div>
          <div className="detail-actions">
            <Button type="button" onClick={() => variant && addToCart(product, variantId, quantity)} disabled={!variant?.available}>Add to bag · {quantity}</Button>
            <Button type="button" variant="outline" size="icon" onClick={() => toggleWishlist(product.slug)} aria-label={`${liked ? "Remove" : "Add"} ${product.name} ${liked ? "from" : "to"} wishlist`} aria-pressed={liked}><Heart size={20} fill={liked ? "currentColor" : "none"} /></Button>
          </div>
          <div className="qty">
            <Button type="button" variant="outline" size="icon-sm" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</Button>
            <span>{quantity}</span>
            <Button type="button" variant="outline" size="icon-sm" onClick={() => setQuantity(Math.min(99, quantity + 1))} disabled={quantity >= 99} aria-label="Increase quantity">+</Button>
          </div>
        </div>
      </section>
      <section className="product-story">
        <p className="story-kicker">THE FRAGRANCE</p>
        <h2>{product.name}: a composition with its own point of view.</h2>
        <p>{product.description}</p>
        <div className="accord-grid">
          {accords.map(({ label, notes }) => (
            <article key={label}><span>{label}</span><strong>{notes.join(" · ")}</strong></article>
          ))}
        </div>
        <p className="concept-disclosure">Fragrance descriptions are illustrative brand copy and not verified formula or performance claims.</p>
      </section>
      {related.length > 0 && <section className="collection-section">
        <header className="section-heading"><p>Continue exploring</p><h2>Related fragrances</h2></header>
        <div className="product-stream">{related.map((item) => <ProductCard key={item.id} product={item} compact />)}</div>
      </section>}
    </main>
  );
}

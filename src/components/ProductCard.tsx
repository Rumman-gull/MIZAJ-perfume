"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { PerfumeProduct } from "@/types/product";
import { useMizajStore } from "@/store/mizaj-store";
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function ProductCard({
  product,
  compact = false,
  appearance = "dark"
}: {
  product: PerfumeProduct;
  compact?: boolean;
  appearance?: "dark" | "light";
}) {
  const { addToCart, toggleWishlist, wishlist } = useMizajStore();
  const variant = product.variants.find((item) => item.available) ?? product.variants[0];
  const liked = wishlist.includes(product.slug);

  return (
    <Card className={`product-card atelier-product-card${compact ? " is-compact" : ""}${appearance === "light" ? " is-light" : ""}`}>
      <CardHeader className="atelier-product-card-header">
        <div>
          <span className="atelier-product-family">{product.fragranceFamily || product.category}</span>
          <CardTitle className="atelier-product-title">
            <Link href={`/shop/${product.slug}`}>{product.name}</Link>
          </CardTitle>
        </div>
        <CardAction>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={`mizaj-heart${liked ? " liked" : ""}`}
                aria-label={`${liked ? "Remove" : "Add"} ${product.name} ${liked ? "from" : "to"} wishlist`}
                aria-pressed={liked}
                onClick={() => toggleWishlist(product.slug)}
              >
                <Heart size={19} fill={liked ? "currentColor" : "none"} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{liked ? "Remove from wishlist" : "Save to wishlist"}</TooltipContent>
          </Tooltip>
        </CardAction>
      </CardHeader>
      <CardContent className="atelier-product-card-content">
        <Link className="product-image atelier-product-image" href={`/shop/${product.slug}`} aria-label={`View ${product.name}`}>
          <Image src={product.images[0]} alt={`Conceptual fragrance still life for ${product.name}`} fill sizes="(max-width: 720px) 90vw, 30vw" />
          <span className="atelier-image-note">CONCEPTUAL IMAGE</span>
          <Badge className="atelier-stock-badge" variant={variant?.available ? "secondary" : "outline"}>
            {variant ? variant.available ? "In stock" : "Out of stock" : "Availability unavailable"}
          </Badge>
        </Link>
        <p className="atelier-product-tagline">{product.tagline || product.fragranceFamily || product.category}</p>
      </CardContent>
      <CardFooter className="atelier-product-card-footer">
        <div>
          {variant?.compareAtPrice && variant.compareAtPrice > variant.price && (
            <del>Rs. {variant.compareAtPrice.toLocaleString("en-PK")}</del>
          )}
          <strong>{variant ? `Rs. ${variant.price.toLocaleString("en-PK")}` : "Price unavailable"}</strong>
          {variant && <span>{variant.size} ml</span>}
        </div>
        <Button type="button" disabled={!variant?.available} onClick={() => variant && addToCart(product, variant.id)}>
          Add to bag
        </Button>
      </CardFooter>
    </Card>
  );
}

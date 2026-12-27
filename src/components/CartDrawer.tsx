"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useMizajStore } from "@/store/mizaj-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const formatPKR = (value: number) => `Rs. ${value.toLocaleString("en-PK")}`;

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQuantity, removeFromCart, accountSyncing, syncNotice } = useMizajStore();
  const subtotal = cart.reduce((sum, item) => {
    const variant = item.product.variants.find((entry) => entry.id === item.variantId);
    return sum + (variant?.price || 0) * item.quantity;
  }, 0);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side="right"
        showCloseButton
        className="atelier-cart-sheet w-[min(480px,100vw)] p-0"
      >
        <SheetHeader className="atelier-cart-header px-6 py-5">
          <SheetTitle className="font-heading text-4xl">Your bag</SheetTitle>
          <SheetDescription>
            {cart.length} {cart.length === 1 ? "fragrance" : "fragrances"} selected
          </SheetDescription>
        </SheetHeader>

        {accountSyncing && <p className="mx-6 mt-4 text-sm" role="status">Synchronizing your saved bag…</p>}
        {syncNotice && <p className="mx-6 mt-4 text-sm" role="status">{syncNotice}</p>}

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="mb-6 font-serif text-3xl">Nothing here yet.</p>
            <Button
              asChild
              className="h-11 rounded-full px-6"
              onClick={() => setCartOpen(false)}
            >
              <Link href="/shop">Explore the collection</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {cart.map((item) => {
                const variant = item.product.variants.find((entry) => entry.id === item.variantId);
                return (
                  <li key={item.variantId} className="atelier-cart-line grid grid-cols-[88px_1fr_auto] gap-4 py-5">
                    <div className="atelier-cart-image relative h-[116px] overflow-hidden">
                      <Image src={item.product.images[0]} alt={item.product.name} fill sizes="88px" className="object-contain p-2" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading text-xl leading-tight">{item.product.name}</p>
                      <p className="atelier-muted mt-1 text-xs">{variant?.size} ml</p>
                      {variant && !variant.available ? (
                        <Badge variant="destructive" className="mt-2">Out of Stock</Badge>
                      ) : (
                        <Badge variant="secondary" className="mt-2">In Stock</Badge>
                      )}
                      <p className="mt-3 text-sm font-semibold">{formatPKR((variant?.price || 0) * item.quantity)}</p>
                      <div className="mt-3 flex items-center gap-2" aria-label="Quantity controls">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon-sm"
                          className="rounded-full"
                          onClick={() => setQuantity(item.variantId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus />
                        </Button>
                        <span className="w-7 text-center text-sm" aria-live="polite">{item.quantity}</span>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon-sm"
                          className="rounded-full"
                          onClick={() => setQuantity(item.variantId, item.quantity + 1)}
                          disabled={item.quantity >= 99}
                          aria-label="Increase quantity"
                        >
                          <Plus />
                        </Button>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => removeFromCart(item.variantId)}
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <Trash2 />
                    </Button>
                  </li>
                );
              })}
            </ul>
            <SheetFooter className="atelier-cart-footer px-6 py-5">
              <div className="mb-4 flex justify-between">
                <span>Subtotal</span>
                <strong>{formatPKR(subtotal)}</strong>
              </div>
              <Button
                asChild
                className="h-11 w-full rounded-full px-6"
                onClick={() => setCartOpen(false)}
              >
                <Link href="/checkout">Proceed to checkout</Link>
              </Button>
              <Button asChild variant="link" onClick={() => setCartOpen(false)}>
                <Link href="/cart">View bag</Link>
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

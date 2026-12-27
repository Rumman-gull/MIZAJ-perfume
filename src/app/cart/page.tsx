"use client";

import Link from "next/link";
import { useMizajStore } from "@/store/mizaj-store";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function CartPage() {
  const { cart, setQuantity, removeFromCart, accountSyncing, syncNotice } = useMizajStore();
  const subtotal = cart.reduce((sum, item) => sum + (item.product.variants.find((v) => v.id === item.variantId)?.price || 0) * item.quantity, 0);
  return (
    <main className="page-shell atelier-cart-page">
      <h1>Your Bag</h1>
      {accountSyncing && <Alert className="mb-6"><AlertDescription>Synchronizing your saved bag…</AlertDescription></Alert>}
      {syncNotice && <Alert className="mb-6"><AlertDescription>{syncNotice}</AlertDescription></Alert>}
      {cart.length === 0 ? <div className="empty-state"><h2>Nothing here yet.</h2><Button asChild><Link href="/shop">Continue Shopping</Link></Button></div> :
      <div className="checkout-layout">
        <ul className="atelier-cart-list">
          {cart.map((item) => { const variant = item.product.variants.find((v) => v.id === item.variantId)!; return (
            <li key={item.variantId} className="atelier-cart-page-line">
              <div><h2>{item.product.name}</h2><p>{variant.size} ml · Rs. {variant.price.toLocaleString("en-PK")}</p>{!variant.available && <p role="status"><strong>Out of Stock</strong></p>}<Button type="button" variant="link" className="px-0" onClick={() => removeFromCart(item.variantId)}>Remove</Button></div>
              <div className="atelier-quantity"><Button type="button" variant="outline" size="icon-sm" onClick={() => setQuantity(item.variantId, item.quantity - 1)} aria-label={`Decrease ${item.product.name} quantity`}>−</Button><span aria-live="polite">{item.quantity}</span><Button type="button" variant="outline" size="icon-sm" onClick={() => setQuantity(item.variantId, item.quantity + 1)} disabled={item.quantity >= 99} aria-label={`Increase ${item.product.name} quantity`}>+</Button></div>
            </li>
          ); })}
        </ul>
        <Card className="atelier-order-summary h-fit">
          <CardHeader><CardTitle>Order summary</CardTitle></CardHeader>
          <CardContent>
            <div className="flex justify-between"><span>Subtotal</span><strong>Rs. {subtotal.toLocaleString("en-PK")}</strong></div>
            <Separator className="my-4" />
            <p>Shipping and taxes are confirmed at checkout.</p>
          </CardContent>
          <CardFooter><Button asChild className="h-11 w-full rounded-full"><Link href="/checkout">Proceed to Checkout</Link></Button></CardFooter>
        </Card>
      </div>}
    </main>
  );
}

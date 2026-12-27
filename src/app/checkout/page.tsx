"use client";

import { FormEvent, useState } from "react";
import { useMizajStore } from "@/store/mizaj-store";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function CheckoutPage() {
  const { cart } = useMizajStore();
  const [notice, setNotice] = useState("");
  const subtotal = cart.reduce((sum, item) => sum + (item.product.variants.find((v) => v.id === item.variantId)?.price || 0) * item.quantity, 0);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("Checkout is a demonstration only. No order was submitted, no payment was processed, and your bag has been kept.");
  };
  return (
    <main className="page-shell atelier-checkout-page">
      <h1>Checkout</h1>
      {notice && <Alert className="atelier-checkout-notice mb-6"><AlertDescription>{notice}</AlertDescription></Alert>}
      {cart.length === 0 ? <p>Your bag is empty.</p> :
      <div className="checkout-layout">
        <form className="mizaj-form-grid" onSubmit={submit}>
          <div className="mizaj-field"><Label htmlFor="checkout-name">Full name</Label><Input id="checkout-name" name="name" required /></div>
          <div className="mizaj-field"><Label htmlFor="checkout-email">Email</Label><Input id="checkout-email" name="email" type="email" required /></div>
          <div className="mizaj-field full"><Label htmlFor="checkout-phone">Phone</Label><Input id="checkout-phone" name="phone" type="tel" required /></div>
          <div className="mizaj-field full"><Label htmlFor="checkout-address">Address</Label><Textarea id="checkout-address" name="address" required /></div>
          <div className="mizaj-field"><Label htmlFor="checkout-city">City</Label><Input id="checkout-city" name="city" required /></div>
          <div className="mizaj-field"><Label htmlFor="checkout-postal">Postal code</Label><Input id="checkout-postal" name="postal" required pattern="[0-9]{5}" /></div>
          <div className="mizaj-field full"><Label htmlFor="checkout-instructions">Delivery instructions</Label><Textarea id="checkout-instructions" name="instructions" maxLength={500} /></div>
          <div className="payment-unconfigured full"><strong>Demo checkout</strong><p>Payment and order submission are not connected. This form does not send or store the details you enter.</p></div>
          <Button className="full h-11 rounded-full" type="submit">Review demo checkout</Button>
        </form>
        <aside className="checkout-summary"><h2>Order summary</h2><ul>{cart.map((item) => { const variant = item.product.variants.find((v) => v.id === item.variantId)!; return <li key={item.variantId}><span>{item.product.name} × {item.quantity}<br /><small>{variant.size} ml</small></span><strong>Rs. {(variant.price * item.quantity).toLocaleString("en-PK")}</strong></li>; })}</ul><div style={{ display:"flex", justifyContent:"space-between", marginTop:16 }}><span>Total</span><strong>Rs. {subtotal.toLocaleString("en-PK")}</strong></div></aside>
      </div>}
    </main>
  );
}

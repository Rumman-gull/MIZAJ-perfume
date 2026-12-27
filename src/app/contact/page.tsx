"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [notice, setNotice] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("This contact form is not connected to a customer-care service. Your message was not sent or stored.");
  };
  return (
    <main className="page-shell">
      <h1>Let&apos;s Connect.</h1>
      <div className="mizaj-form-shell">
        <form className="mizaj-form-grid" onSubmit={submit}>
          <div className="mizaj-field"><Label htmlFor="contact-name">Full name</Label><Input id="contact-name" name="name" required /></div>
          <div className="mizaj-field"><Label htmlFor="contact-email">Email</Label><Input id="contact-email" name="email" type="email" required /></div>
          <div className="mizaj-field"><Label htmlFor="contact-phone">Phone number</Label><Input id="contact-phone" name="phone" type="tel" /></div>
          <div className="mizaj-field"><Label htmlFor="contact-subject">Subject</Label><Input id="contact-subject" name="subject" required /></div>
          <div className="mizaj-field full"><Label htmlFor="contact-message">Message</Label><Textarea id="contact-message" name="message" minLength={10} maxLength={1200} required /></div>
          <Button className="full h-11 rounded-full" type="submit">Send message</Button>
          {notice && <Alert className="full border-[#d6c8ba] bg-transparent text-inherit"><AlertCircle /><AlertDescription>{notice}</AlertDescription></Alert>}
        </form>
        <aside className="contact-information"><p>MIZAJ PERFUME</p><h2>Customer care</h2><p>Our current listed location is Lahore, Pakistan. A verified email address, phone number, and street address have not been configured.</p><p><Link href="/faq">Visit frequently asked questions ↗</Link></p><p>Form submission is not configured in this demonstration.</p></aside>
      </div>
    </main>
  );
}

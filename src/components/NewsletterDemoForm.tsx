"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NewsletterDemoForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <form onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}>
        <label className="sr-only" htmlFor="newsletter-email">Email address</label>
        <Input id="newsletter-email" type="email" required placeholder="Your email address" />
        <Button type="submit">Join the list <ArrowRight /></Button>
      </form>
      <small>This demo form does not submit or store your email.</small>
      {submitted && <p className="atelier-newsletter-notice" role="status">Newsletter sign-up is a demo only. Your email was not submitted or stored.</p>}
    </>
  );
}

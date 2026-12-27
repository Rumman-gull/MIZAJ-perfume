"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { createMotionContext, gsap, revealImagesOnScroll, revealOnScroll, ScrollTrigger } from "@/lib/animations";

const staggeredSelectors = [
  ".shop-grid .product-card",
  ".product-stream .product-card",
  ".home-collection-grid .home-collection-card",
  ".collection-directory-grid .collection-tile",
  ".journal-grid > article",
  ".note-panels article",
  ".about-values article"
];

const imageSelectors = [
  ".product-image img",
  ".home-collection-card img",
  ".collection-tile-image img",
  ".journal-card-image img",
  ".experience-chapter-image img",
  ".lookbook-grid img"
];

const individualSelectors = [
  "[data-reveal]",
  ".experience-chapter",
  ".brand-footer"
];

const pageEntranceSelectors = [
  "main > .shop-hero",
  "main > .discover-hero",
  "main > .collection-directory-hero",
  "main > .journal-hero",
  "main > .notes-hero",
  "main > .about-hero",
  "main > .collection-hero",
  "main > .article-page > .article-header",
  "main > .page-shell > h1"
];

export default function MotionEnhancements() {
  const pathname = usePathname();

  useEffect(() => {
    const context = createMotionContext(document.body, () => {
      document.body.querySelectorAll<HTMLElement>("[data-page-entrance]").forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0.82, y: 18 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.78,
          ease: "power3.out"
        });
      });

      pageEntranceSelectors.forEach((selector) => {
        document.body.querySelectorAll<HTMLElement>(selector).forEach((element) => {
          gsap.fromTo(element, { autoAlpha: 0.84, y: 14 }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out"
          });
        });
      });

      staggeredSelectors.forEach((selector) => {
        const elements = Array.from(document.body.querySelectorAll(selector));
        revealOnScroll(elements, 0.09);
      });

      imageSelectors.forEach((selector) => {
        const elements = Array.from(document.body.querySelectorAll(selector));
        revealImagesOnScroll(elements, 0.08);
      });

      individualSelectors.forEach((selector) => {
        document.body.querySelectorAll(selector).forEach((element) => revealOnScroll([element]));
      });

      ScrollTrigger.refresh();
    });

    return () => context?.revert();
  }, [pathname]);

  return null;
}

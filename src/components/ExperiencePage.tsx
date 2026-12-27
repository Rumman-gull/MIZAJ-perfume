"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { products } from "@/data/products";
import { createMotionContext, gsap, prefersReducedMotion } from "@/lib/animations";
import { Button } from "@/components/ui/button";

type ScentLayer = "topNotes" | "heartNotes" | "baseNotes";

const layers: Array<{ key: ScentLayer; label: string; title: string; description: string }> = [
  { key: "topNotes", label: "TOP NOTES", title: "The first impression", description: "A first breath of brightness opens the composition and sets its mood." },
  { key: "heartNotes", label: "HEART NOTES", title: "The character", description: "As the opening softens, the fragrance reveals the notes that give it its point of view." },
  { key: "baseNotes", label: "BASE NOTES", title: "The lasting memory", description: "Woods, musk, and warm accords create the deeper impression that stays with you." }
];

const chapters = [
  {
    number: "01",
    title: "A first impression.",
    label: "THE OPENING",
    copy: "Light moves first. Bright, airy notes welcome you into the fragrance and leave room for what comes next.",
    image: "/img/images%20(25).jpg",
    alt: "Conceptual bright fragrance still life"
  },
  {
    number: "02",
    title: "A character unfolds.",
    label: "THE HEART",
    copy: "Floral and spice facets gather at the heart, turning an opening into something unmistakably personal.",
    image: "/img/images%20(10).jpg",
    alt: "Conceptual floral fragrance still life"
  },
  {
    number: "03",
    title: "A memory remains.",
    label: "THE TRAIL",
    copy: "Warm woods and soft depth bring the story to a close, leaving an impression that feels like your own.",
    image: "/img/images%20(1).jpg",
    alt: "Conceptual woody fragrance still life"
  }
];

export default function ExperiencePage() {
  const rootRef = useRef<HTMLElement>(null);
  const storyImageRef = useRef<HTMLImageElement>(null);
  const [productId, setProductId] = useState(products[0].id);
  const [layerKey, setLayerKey] = useState<ScentLayer>("topNotes");
  const activeProduct = products.find((product) => product.id === productId) ?? products[0];
  const activeLayer = layers.find((layer) => layer.key === layerKey) ?? layers[0];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const context = createMotionContext(root, () => {
      gsap.fromTo(".experience-wordmark", { autoAlpha: 0, yPercent: 35 }, {
        autoAlpha: 1,
        yPercent: 0,
        duration: 1.15,
        ease: "power3.out"
      });
      gsap.fromTo(".experience-hero-copy > *", { autoAlpha: 0.72, y: 20 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.11,
        delay: 0.2
      });
      gsap.fromTo(".experience-opening-image", { scale: 1.02 }, {
        scale: 1.14,
        ease: "none",
        scrollTrigger: {
          trigger: ".experience-hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.65
        }
      });
    });

    return () => context?.revert();
  }, []);

  useEffect(() => {
    const image = storyImageRef.current;
    if (!image || prefersReducedMotion()) return;

    const animation = gsap.fromTo(image, { autoAlpha: 0.75, scale: 1.035 }, {
      autoAlpha: 1,
      scale: 1,
      duration: 0.65,
      ease: "power2.out"
    });
    return () => {
      animation.kill();
    };
  }, [activeProduct.id]);

  return (
    <main className="experience-page" ref={rootRef}>
      <section className="experience-hero" aria-label="Mizaj fragrance experience">
        <Image className="experience-opening-image" src="/img/images%20(29).jpg" alt="Conceptual perfume bottles arranged in a dark, atmospheric still life" fill loading="eager" fetchPriority="high" sizes="100vw" />
        <div className="experience-hero-shade" />
        <div className="experience-hero-copy">
          <p>AN IMMERSIVE FRAGRANCE STORY</p>
          <span className="experience-wordmark" aria-label="Mizaj">MIZAJ</span>
          <h1>A presence beyond the moment.</h1>
          <p>Discover the feeling, the layers, and the lasting impression of scent.</p>
          <Button asChild><Link href="#the-story">Enter the story</Link></Button>
        </div>
        <a className="experience-scroll" href="#the-story"><span />SCROLL TO EXPERIENCE</a>
        <p className="experience-image-note">CONCEPTUAL FRAGRANCE IMAGERY</p>
      </section>

      <section className="experience-manifesto" id="the-story" data-reveal>
        <p className="home-eyebrow">MIZAJ — A MATTER OF CHARACTER</p>
        <h2>Fragrance is an invisible language.</h2>
        <p>It speaks in first impressions, in quiet details, and in the memories that stay after a moment has passed.</p>
      </section>

      <section className="experience-chapters">
        {chapters.map((chapter, index) => (
          <article className={`experience-chapter${index % 2 ? " reverse" : ""}`} key={chapter.number}>
            <div className="experience-chapter-image"><Image src={chapter.image} alt={chapter.alt} fill sizes="(max-width: 720px) 100vw, 52vw" /></div>
            <div className="experience-chapter-copy">
              <p>{chapter.number} / {chapter.label}</p>
              <h2>{chapter.title}</h2>
              <span>{chapter.copy}</span>
            </div>
          </article>
        ))}
        <p className="concept-disclosure experience-disclosure">Imagery and fragrance descriptions are illustrative. Packaging and scent experience may differ.</p>
      </section>

      <section className="experience-interactive">
        <header data-reveal>
          <p className="home-eyebrow">EXPLORE A FRAGRANCE</p>
          <h2>Every scent has its own story.</h2>
          <p>Choose a composition, then follow it from first impression to lasting memory.</p>
        </header>
        <div className="experience-product-picker" role="group" aria-label="Choose a fragrance">
          {products.map((product) => (
            <Button type="button" key={product.id} variant={product.id === activeProduct.id ? "default" : "outline"} onClick={() => setProductId(product.id)} aria-pressed={product.id === activeProduct.id}>
              {product.name}
            </Button>
          ))}
        </div>
        <div className="experience-story-panel">
          <div className="experience-story-image">
            <Image ref={storyImageRef} key={activeProduct.id} src={activeProduct.images[0]} alt={`Conceptual fragrance image for ${activeProduct.name}`} fill sizes="(max-width: 720px) 100vw, 45vw" />
            <span>CONCEPT IMAGE</span>
          </div>
          <div className="experience-story-copy" aria-live="polite">
            <p className="home-eyebrow">{activeProduct.fragranceFamily}</p>
            <h3>{activeProduct.name}</h3>
            <p className="experience-tagline">{activeProduct.tagline}</p>
            <div className="experience-layer-tabs" role="group" aria-label="Choose a fragrance layer">
              {layers.map((layer) => (
                <Button type="button" key={layer.key} variant={layer.key === layerKey ? "default" : "ghost"} size="sm" aria-pressed={layer.key === layerKey} onClick={() => setLayerKey(layer.key)}>
                  {layer.label}
                </Button>
              ))}
            </div>
            <h4>{activeLayer.title}</h4>
            <p>{activeLayer.description}</p>
            <p className="experience-notes">{activeProduct[layerKey].join(" · ")}</p>
            <Link className="home-text-link" href={`/shop/${activeProduct.slug}`}>Discover {activeProduct.name} <span>↗</span></Link>
          </div>
        </div>
        <p className="concept-disclosure experience-disclosure">Fragrance notes and imagery are illustrative sample content, not verified formula or performance claims.</p>
      </section>

      <section className="experience-finale">
        <Image src="/img/images%20(22).jpg" alt="" fill sizes="100vw" />
        <div data-reveal>
          <p className="home-eyebrow">FIND YOUR SIGNATURE</p>
          <h2>Let the story become yours.</h2>
          <Button asChild><Link href="/collections">Explore the collection</Link></Button>
        </div>
      </section>
    </main>
  );
}

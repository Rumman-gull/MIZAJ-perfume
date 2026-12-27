import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Our Story — Mizaj Perfume",
  description: "Explore Mizaj's approach to fragrance, individuality, and personal expression."
};

export default function AboutPage() {
  return (
    <main>
      <section className="about-hero">
        <Image src="/img/images%20(2).jpg" alt="Conceptual fragrance still life in a softly lit interior" fill loading="eager" fetchPriority="high" sizes="100vw" />
        <div><p>MIZAJ PERFUME</p><h1>More than a fragrance.<br />A feeling.</h1><span>An invisible signature that stays with you.</span></div>
      </section>
      <section className="brand-story">
        <p className="story-kicker">OUR PHILOSOPHY</p>
        <h2>A fragrance is not simply something you wear. It is something people remember.</h2>
      </section>
      <section className="brand-introduction about-philosophy">
        <div><p className="story-kicker">WHY MIZAJ</p><h2>Fragrance is a language without words.</h2><p>Mizaj is a space to explore personality, emotion, memory, and character through scent. Each composition in the collection is presented as an invitation to find a fragrance that feels like your own.</p></div>
        <div className="brand-introduction-image"><Image src="/img/images%20(2).jpg" alt="A clear fragrance vessel in a softly lit interior" fill sizes="(max-width:720px) 100vw, 48vw" /></div>
      </section>
      <section className="about-values">
        <p className="story-kicker">THE MIZAJ APPROACH</p>
        <div><article><span>01</span><h2>Character</h2><p>Every scent begins with a distinct point of view.</p></article><article><span>02</span><h2>Expression</h2><p>Fragrance is personal; there is no single way to wear it.</p></article><article><span>03</span><h2>Memory</h2><p>The most meaningful scent is the one that stays with you.</p></article></div>
      </section>
      <section className="about-closing"><Image src="/img/images%20(22).jpg" alt="Conceptual perfume bottle in a warm atmospheric composition" fill sizes="100vw" /><div><p>DISCOVER YOUR SIGNATURE</p><h2>Find the scent that feels like you.</h2><Button asChild><Link href="/discover">Explore Mizaj</Link></Button></div></section>
      <p className="concept-disclosure about-disclosure">Images are conceptual fragrance mood imagery and do not claim to depict actual Mizaj packaging.</p>
    </main>
  );
}

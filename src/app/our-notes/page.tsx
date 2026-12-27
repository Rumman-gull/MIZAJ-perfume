import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fragrance Notes Guide — Mizaj Perfume",
  description: "Learn about fragrance top, heart, and base notes, and explore common fragrance families."
};

const notes = [
  { title: "Top notes", subtitle: "The first impression", description: "The opening of a fragrance introduces its first facets. Citrus, aromatic, and bright notes are common examples.", image: "/img/images%20(25).jpg", examples: ["Bergamot", "Lemon", "Orange", "Grapefruit", "Mint"] },
  { title: "Heart notes", subtitle: "The character", description: "As the opening softens, the heart notes come forward and give the fragrance much of its central character.", image: "/img/images%20(10).jpg", examples: ["Rose", "Jasmine", "Lavender", "Saffron", "Cinnamon"] },
  { title: "Base notes", subtitle: "The lasting foundation", description: "Woods, amber, musk, and other deeper facets round out the composition and shape its later impression.", image: "/img/images%20(1).jpg", examples: ["Oud", "Amber", "Musk", "Vanilla", "Cedarwood"] }
];

const families = [
  ["Woody", "Dry, smooth, smoky, or creamy facets that bring structure.", "/img/images%20(1).jpg"],
  ["Floral", "Petal-like notes that can feel fresh, powdery, lush, or sheer.", "/img/images%20(19).jpg"],
  ["Amber", "A warm accord with resinous, sweet, and softly spiced impressions.", "/img/images%20(8).jpg"],
  ["Citrus", "Bright peel-like notes that bring an energetic opening.", "/img/images%20(22).jpg"],
  ["Fresh", "Clean aromatic and green impressions with an airy character.", "/img/images%20(25).jpg"],
  ["Oriental", "A broad family of warm, expressive spice, floral, and woody accords.", "/img/images%20(21).jpg"]
];

export default function NotesPage() {
  return (
    <main>
      <header className="notes-hero"><p>THE LANGUAGE OF PERFUME</p><h1>Understand<br />your scent.</h1><span>Fragrance is a story that unfolds in layers.</span></header>
      <section className="notes-pyramid">
        <p className="story-kicker">THE FRAGRANCE PYRAMID</p>
        <div className="notes-layer-list">
          {notes.map((note, index) => (
            <article key={note.title} className={`notes-layer notes-layer-${index + 1}`}>
              <div><p>0{index + 1} — {note.subtitle}</p><h2>{note.title}</h2><p>{note.description}</p><strong>{note.examples.join(" · ")}</strong></div>
              <div className="notes-layer-image"><Image src={note.image} alt={`Conceptual imagery for ${note.title.toLowerCase()}`} fill sizes="(max-width:720px) 100vw, 35vw" /></div>
            </article>
          ))}
        </div>
        <p className="concept-disclosure">Note examples are educational and may not appear in every fragrance shown.</p>
      </section>
      <section className="notes-families">
        <header className="section-heading"><p>Explore by character</p><h2>Fragrance families</h2></header>
        <div className="notes-family-grid">
          {families.map(([title, description, image]) => <Link href={`/collections/${title.toLowerCase()}`} key={title} className="notes-family-card">
            <div><Image src={image} alt={`Conceptual ${title.toLowerCase()} fragrance image`} fill sizes="(max-width:720px) 100vw, 30vw" /></div>
            <h3>{title}</h3><p>{description}</p><span className="text-button">Explore family ↗</span>
          </Link>)}
        </div>
      </section>
    </main>
  );
}

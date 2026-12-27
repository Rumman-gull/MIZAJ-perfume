"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { articles } from "@/data/articles";
import { Button } from "@/components/ui/button";

export default function JournalIndex() {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(articles.map((article) => article.category)))];
  const visible = useMemo(() => category === "All" ? articles : articles.filter((article) => article.category === category), [category]);
  const featured = articles[0];

  return (
    <main>
      <section className="journal-hero atelier-journal-hero">
        <p className="atelier-eyebrow">THE MIZAJ JOURNAL</p>
        <h1>Notes on the art of scent.</h1>
        <span>Ideas, stories, and ways to explore the world of fragrance.</span>
      </section>
      <section className="journal-feature">
        <div className="journal-feature-image"><Image src={featured.image} alt="Conceptual amber perfume imagery" fill sizes="(max-width:720px) 100vw, 55vw" /></div>
        <div><p>{featured.category} <span>· {featured.readingTime}</span></p><h2>{featured.title}</h2><p>{featured.excerpt}</p><Button asChild variant="outline"><Link href={`/journal/${featured.slug}`}>Read the story</Link></Button></div>
      </section>
      <section className="journal-listing">
        <header className="section-heading"><p>Explore the journal</p><h2>Stories &amp; perspectives</h2></header>
        <div className="journal-filters" aria-label="Filter journal by category">
          {categories.map((item) => <Button key={item} type="button" variant={category === item ? "default" : "outline"} size="sm" onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</Button>)}
        </div>
        <div className="journal-grid">
          {visible.map((article) => (
            <article key={article.slug}>
              <Link className="journal-card-image" href={`/journal/${article.slug}`}><Image src={article.image} alt={`Conceptual fragrance imagery for ${article.title}`} fill sizes="(max-width:720px) 100vw, 30vw" /></Link>
              <p>{article.category} <span>· {article.readingTime}</span></p>
              <h3><Link href={`/journal/${article.slug}`}>{article.title}</Link></h3>
              <p>{article.excerpt}</p>
              <Link className="text-button" href={`/journal/${article.slug}`}>Read article <span>↗</span></Link>
            </article>
          ))}
        </div>
        <p className="editorial-disclosure">Editorial sample content for the Mizaj journal.</p>
      </section>
    </main>
  );
}

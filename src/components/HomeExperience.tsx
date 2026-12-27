import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import ProductCard from "./ProductCard";
import NewsletterDemoForm from "./NewsletterDemoForm";
import { articles } from "@/data/articles";
import type { PerfumeProduct } from "@/types/product";
import type { LiveCollection } from "@/lib/supabase/queries/catalogue";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HomeExperience({
  featuredProducts,
  collections
}: {
  featuredProducts: PerfumeProduct[];
  collections: LiveCollection[];
}) {
  const featuredCollections = collections.slice(0, 3);
  const journalPreview = articles.slice(0, 3);

  return (
    <main className="atelier-home">
      <section className="atelier-home-hero">
        <div className="atelier-home-hero-copy" data-page-entrance>
          <p className="atelier-eyebrow">MIZAJ · THE SCENT ATELIER</p>
          <h1>Find the scent that feels like <em>you.</em></h1>
          <p className="atelier-home-intro">A considered collection of fragrance, character, and personal expression.</p>
          <div className="atelier-home-actions">
            <Button asChild size="lg"><Link href="/shop">Explore fragrances <ArrowRight /></Link></Button>
            <Button asChild variant="ghost" size="lg"><Link href="/discover">Find your scent <ArrowUpRight /></Link></Button>
          </div>
          <div className="atelier-hero-note">
            <span className="atelier-index">01 / 06</span>
            <span>Fragrance, discovered at your own pace.</span>
          </div>
        </div>
        <figure className="atelier-home-visual">
          <Image src="/img/images%20(22).jpg" alt="Conceptual fragrance still life in natural light" fill loading="eager" fetchPriority="high" sizes="(max-width: 800px) 100vw, 52vw" />
          <figcaption><span>THE MIZAJ COLLECTION</span><span>CONCEPTUAL IMAGE</span></figcaption>
        </figure>
        <a className="atelier-scroll-cue" href="#fragrance-edit" aria-label="Scroll to the fragrance edit"><ArrowDownRight /></a>
      </section>

      <section className="atelier-philosophy" data-reveal>
        <p className="atelier-eyebrow">A PERSONAL SIGNATURE</p>
        <h2>Fragrance is an invisible language—<span>quietly, unmistakably your own.</span></h2>
        <Link className="atelier-text-link" href="/about">The Mizaj point of view <ArrowUpRight /></Link>
      </section>

      <section className="atelier-product-section" id="fragrance-edit">
        <header className="atelier-section-heading" data-reveal>
          <div>
            <p className="atelier-eyebrow">THE FRAGRANCE EDIT</p>
            <h2>Meet your next signature.</h2>
          </div>
          <Button asChild variant="outline"><Link href="/shop">Shop the collection <ArrowRight /></Link></Button>
        </header>
        {featuredProducts.length ? (
          <div className="atelier-product-grid">
            {featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <Card className="atelier-empty-card">
            <CardContent>
              <p className="atelier-eyebrow">THE COLLECTION</p>
              <h3>New compositions are on their way.</h3>
              <p>There are no featured fragrances available at the moment. Explore the full catalogue or return soon.</p>
              <Button asChild variant="outline"><Link href="/shop">Browse all fragrances <ArrowRight /></Link></Button>
            </CardContent>
          </Card>
        )}
        <p className="atelier-disclosure">Live catalogue details and prices are supplied by Mizaj. Images and editorial descriptions may be conceptual.</p>
      </section>

      <section className="atelier-collections-section">
        <header className="atelier-section-heading" data-reveal>
          <div>
            <p className="atelier-eyebrow">EXPLORE BY CHARACTER</p>
            <h2>Choose a point of view.</h2>
          </div>
          <Button asChild variant="ghost"><Link href="/collections">All collections <ArrowUpRight /></Link></Button>
        </header>
        {featuredCollections.length ? (
          <div className="atelier-collection-grid">
            {featuredCollections.map((collection, index) => (
              <Link className={`atelier-collection-card atelier-collection-card-${index + 1}`} href={`/collections/${collection.slug}`} key={collection.slug}>
                <Image src={collection.imageUrl ?? "/img/images%20(25).jpg"} alt={`Conceptual fragrance image for ${collection.name}`} fill sizes="(max-width: 760px) 90vw, 33vw" />
                <span className="atelier-collection-index">0{index + 1}</span>
                <div>
                  <p>{collection.description ?? "Explore this fragrance collection."}</p>
                  <h3>{collection.name}</h3>
                  <span className="atelier-text-link">Explore collection <ArrowUpRight /></span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="atelier-inline-empty">Collections will appear here when they are available.</p>
        )}
        <p className="atelier-disclosure">Collection imagery is conceptual. Product packaging may differ from the artwork shown.</p>
      </section>

      <section className="atelier-discovery-section">
        <div className="atelier-discovery-copy" data-reveal>
          <p className="atelier-eyebrow">A MORE PERSONAL WAY TO EXPLORE</p>
          <h2>Not sure where to begin?</h2>
          <p>Share the notes and moods you are drawn to. The fragrance finder will help you explore the collection.</p>
          <Button asChild><Link href="/discover">Begin your discovery <ArrowRight /></Link></Button>
        </div>
        <div className="atelier-discovery-art">
          <Image src="/img/images%20(28).jpg" alt="Conceptual fragrance objects arranged as an editorial still life" fill sizes="(max-width: 760px) 100vw, 44vw" />
          <span>THE ART OF PERSONAL SCENT</span>
        </div>
      </section>

      <section className="atelier-notes-section">
        <div className="atelier-notes-image">
          <Image src="/img/images%20(29).jpg" alt="Conceptual image evoking fragrance ingredients and texture" fill sizes="(max-width: 760px) 100vw, 42vw" />
        </div>
        <div className="atelier-notes-copy" data-reveal>
          <p className="atelier-eyebrow">THE LANGUAGE OF PERFUME</p>
          <h2>First impression.<br />Heart. Lasting trace.</h2>
          <p>Many fragrances unfold in layers. Learning about top, heart, and base notes offers one way to notice how a composition changes over time.</p>
          <ol>
            <li><span>01</span><div><strong>Top</strong><small>The opening impression</small></div></li>
            <li><span>02</span><div><strong>Heart</strong><small>The character at its centre</small></div></li>
            <li><span>03</span><div><strong>Base</strong><small>The deeper impression that remains</small></div></li>
          </ol>
          <Button asChild variant="outline"><Link href="/our-notes">Explore fragrance notes <ArrowRight /></Link></Button>
        </div>
      </section>

      <section className="atelier-journal-section">
        <header className="atelier-section-heading" data-reveal>
          <div>
            <p className="atelier-eyebrow">FROM THE JOURNAL</p>
            <h2>Notes on the art of scent.</h2>
          </div>
          <Button asChild variant="outline"><Link href="/journal">Read the journal <ArrowRight /></Link></Button>
        </header>
        <div className="atelier-journal-grid">
          {journalPreview.map((article, index) => (
            <Link className="atelier-journal-card" href={`/journal/${article.slug}`} key={article.slug}>
              <div className="atelier-journal-image">
                <Image src={article.image} alt="" fill sizes="(max-width: 760px) 90vw, 30vw" />
                <span>0{index + 1}</span>
              </div>
              <p className="atelier-eyebrow">{article.category} · {article.readingTime}</p>
              <h3>{article.title}</h3>
              <p>{article.excerpt}</p>
              <span className="atelier-text-link">Read article <ArrowUpRight /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="atelier-newsletter-section">
        <p className="atelier-eyebrow">A LETTER FROM MIZAJ</p>
        <h2>Stay close to the world of scent.</h2>
        <p>Occasional notes on fragrance, composition, and the details that make a scent personal.</p>
        <NewsletterDemoForm />
      </section>
    </main>
  );
}

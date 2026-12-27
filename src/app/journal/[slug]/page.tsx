import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { articles, getArticle } from "@/data/articles";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  return article ? { title: `${article.title} — The Mizaj Journal`, description: article.excerpt } : { title: "Journal story not found" };
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <main className="article-page">
      <header className="article-header">
        <Link href="/journal" className="article-back">← The Mizaj Journal</Link>
        <p>{article.category} <span>· {article.readingTime}</span></p>
        <h1>{article.title}</h1>
        <p>{article.excerpt}</p>
      </header>
      <div className="article-image"><Image src={article.image} alt={`Conceptual fragrance image accompanying ${article.title}`} fill loading="eager" fetchPriority="high" sizes="100vw" /></div>
      <article className="article-body">
        {article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p className="editorial-disclosure">Editorial sample content. Fragrance descriptions are general guidance and are not formula claims.</p>
        <Link className="text-button" href="/journal">Back to the journal <span>↗</span></Link>
      </article>
    </main>
  );
}

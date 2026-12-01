import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Wordmark from "@/app/components/Wordmark";
import { articles, formatArticleDate } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

/* Every article is known at build time; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  return article ? { title: `${article.title} | Matrix` } : {};
}

/** Deliberately minimal: title, publish date and body. */
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <div className="mx-article-page">
      {/* The homepage's nav shell, so the wordmark lands in the same spot at every width. */}
      <div className="nav-main mx-article-page__nav">
        <div className="nav">
          <Link aria-label="home" href="/" className="link-wrapper align-left w-inline-block">
            <Wordmark decorative />
          </Link>
        </div>
      </div>
      <main className="mx-article">
        <h1 className="mx-article__title">{article.title}</h1>
        <time className="mx-label mx-article__date" dateTime={article.date}>
          {formatArticleDate(article.date)}
        </time>
        <div className="mx-article__body">
          {article.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </main>
    </div>
  );
}

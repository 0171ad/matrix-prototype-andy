import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { copyright, heroCopy, promotedArticles, SITE_ASSET, tagline } from "@/lib/content";
import HeroPattern from "./HeroPattern";
import HeroTagline from "./HeroTagline";

const PARTNER_LOGO = `${SITE_ASSET}693a883f72be51f736aa82cc_matrix_partner_logo.svg`;

/**
 * The hero copy, split into words for the reveal in loader.css. `--i` is each
 * word's place in the whole copy, so the second paragraph picks up where the
 * first leaves off rather than starting again alongside it. The words stay
 * plain inline spans with the spaces as text between them, so the copy is
 * shaped, wraps and reads exactly as it did unsplit.
 */
function revealWords(paragraphs: readonly string[]) {
  let index = 0;
  return paragraphs.map((paragraph) =>
    paragraph.split(" ").flatMap((word, i) => {
      const span = (
        <span className="mx-reveal" key={index} style={{ "--i": index } as CSSProperties}>
          {word}
        </span>
      );
      index += 1;
      return i === 0 ? [span] : [" ", span];
    }),
  );
}

/**
 * Full-viewport opening screen: copy down the left, the blue pattern on the
 * right, and a three-up row pinned to the bottom of the fold.
 */
export default function Hero() {
  const copy = revealWords(heroCopy);

  return (
    <section id="header" className="section section-home-header">
      <div className="container height-100">
        <div className="padding-all height-100">
          <div className="header-layout">
            <div className="layout-2-col">
              <div className="layout-left-col-home">
                <div className="spacer-xxxhuge" />
                {copy.map((paragraph, i) => (
                  <div className="max-width-small indent mobile-max-width-full" key={i}>
                    <p className={i === 0 ? "text-size-small margin-bottom margin-custom1" : "text-size-small"}>
                      {paragraph}
                    </p>
                  </div>
                ))}
                <div className="click-trigger" />
              </div>
              <HeroPattern />
            </div>
            {promotedArticles.length > 0 && (
              <nav className="mx-promoted" aria-label="News">
                <p className="mx-label">News</p>
                {promotedArticles.map((article) => (
                  <Link className="mx-article-link" href={`/articles/${article.slug}`} key={article.slug}>
                    {article.title}
                  </Link>
                ))}
              </nav>
            )}
            <div className="layout-3-col hide-tablet">
              <div>
                <HeroTagline>{tagline}</HeroTagline>
              </div>
              <div>
                <div className="text-size-small">{copyright}</div>
              </div>
              <div className="logo-wrapper is-hero">
                <Image
                  src={PARTNER_LOGO}
                  alt="Matrix Partners"
                  width={94}
                  height={46}
                  className="logo-bottom"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

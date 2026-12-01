"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * The panel's title: a company's logo, or its name if it has no logo or the
 * logo fails, never a broken image. SVGs are fetched and inlined rather than
 * put in an <img>, which can't inherit `currentColor`: inlined, they take the
 * text colour. The files in /logos are sanitized when added (see the README).
 * Mount with `key={name}`.
 */
export default function CompanyLogo({
  src,
  name,
  href,
}: {
  src?: string;
  name: string;
  href?: string;
}) {
  const [markup, setMarkup] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const isSvg = src?.endsWith(".svg") ?? false;

  useEffect(() => {
    if (!src || !isSvg) return;
    const controller = new AbortController();
    fetch(src, { signal: controller.signal })
      .then((response) => (response.ok ? response.text() : Promise.reject()))
      .then((text) => (text.trimStart().startsWith("<svg") ? setMarkup(text) : setFailed(true)))
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [src, isSvg]);

  const linked = (children: React.ReactNode) =>
    href ? (
      <a href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    ) : (
      children
    );

  if (!src || failed) return <h2 className="mx-panel__name">{linked(name)}</h2>;

  return (
    <h2 className="mx-panel__title">
      {linked(
        <>
          <span className="sr-only">{name}</span>
          {isSvg ? (
            <span
              className="mx-panel__logo"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: markup ?? "" }}
            />
          ) : (
            <Image
              className="mx-panel__logo mx-panel__logo--raster"
              src={src}
              alt=""
              width={200}
              height={40}
              style={{ width: "auto" }}
              unoptimized
              onError={() => setFailed(true)}
            />
          )}
        </>,
      )}
    </h2>
  );
}

"use client";

import { useEffect, useState } from "react";

/**
 * The tagline pinned to the bottom of the opening screen. It belongs to the
 * hero, so it retires once the hero has scrolled away rather than riding over
 * the rest of the page and colliding with the footer.
 */
export default function HeroTagline({ children }: { children: React.ReactNode }) {
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("header");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => setInHero(entry.isIntersecting), {
      threshold: 0,
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`fixed-foter__div${inHero ? "" : " is--retired"}`}>
      <p className="text-size-small">{children}</p>
    </div>
  );
}

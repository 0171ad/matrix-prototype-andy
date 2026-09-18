"use client";

import { useEffect, useRef, useState } from "react";

import { sections } from "@/lib/content";
import Wordmark from "./Wordmark";

/**
 * Fixed nav: wordmark on the left, section links on the right, and a dot that
 * slides to whichever section is in view (`.menu-dot-wrapper` animates `top`).
 */
/**
 * Scroll distance, in px, at which the wordmark collapses to the mark.
 * Measured from the published site — it differs per breakpoint.
 */
function collapseThreshold(width: number) {
  if (width >= 992) return 16;
  if (width >= 768) return 185;
  return 97;
}

export default function SiteNav() {
  const [active, setActive] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  /* Scroll spy: the section occupying the middle band of the viewport wins. */
  useEffect(() => {
    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = sections.findIndex((s) => s.id === visible.target.id);
        if (index >= 0) setActive(index);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5] },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* The wordmark closes to the mark as soon as the page leaves the top. */
  useEffect(() => {
    let frame = 0;
    const apply = () => {
      frame = 0;
      setCollapsed(window.scrollY > collapseThreshold(window.innerWidth));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* Measure rather than assume a row height, so the dot tracks wrapped text. */
  useEffect(() => {
    const list = listRef.current;
    const dot = dotRef.current;
    if (!list || !dot) return;
    const item = list.children[active] as HTMLElement | undefined;
    if (item) dot.style.top = `${item.offsetTop}px`;
  }, [active]);

  return (
    <div className="nav-main">
      <div className="head-bg__div" />
      <div className="nav">
        <a aria-label="home" href="#header" className="link-wrapper align-left w-inline-block">
          <Wordmark collapsed={collapsed} />
        </a>
        <div className="menu-links-wrapper">
          <div className="menu-dot-wrapper" ref={dotRef}>
            <div className="menu-dot" />
          </div>
          <ul role="list" className="nav-list" ref={listRef}>
            {sections.map(({ id, label, anchor }, i) => (
              <li key={id}>
                <a
                  href={`#${anchor}`}
                  className="nav-list-item w-inline-block"
                  aria-current={i === active ? "true" : undefined}
                >
                  <div>{label}</div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

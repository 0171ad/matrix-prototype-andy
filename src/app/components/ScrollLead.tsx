"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A section lead that reads itself in as the section is read. It starts grey
 * and fills black word by word, in step with the scroll through the block
 * beside it: none at all when that block reaches the lead's sticky top, all of
 * it once the block's end is in view.
 *
 * Only where the lead is sticky (992px and up). Below that the lead sits above
 * its block rather than beside it, so there's nothing to keep pace with and it
 * renders black.
 */

const WIDE = "(min-width: 992px)";

/** The sticky offset of .layout-left-col.is-sticky in matrix.css. */
const STICKY_TOP_REM = 9;

export default function ScrollLead({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  /* Words read so far; the whole lead until the first measurement says otherwise. */
  const [read, setRead] = useState(words.length);

  useEffect(() => {
    const lead = ref.current;
    const block = lead?.closest(".layout-2-col")?.querySelector<HTMLElement>(".layout-col");
    if (!lead || !block) return;

    const wide = window.matchMedia(WIDE);
    let frame = 0;

    const measure = () => {
      frame = 0;
      if (!wide.matches) {
        setRead(words.length);
        return;
      }
      const top = STICKY_TOP_REM * parseFloat(getComputedStyle(document.documentElement).fontSize);
      const { top: blockTop, height } = block.getBoundingClientRect();
      const travel = Math.max(1, height - (window.innerHeight - top));
      const progress = Math.min(1, Math.max(0, (top - blockTop) / travel));
      setRead(Math.round(progress * words.length));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    wide.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      wide.removeEventListener("change", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [words.length]);

  return (
    <p className={className} ref={ref}>
      {words.map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className={`mx-lead-word${i < read ? " is--read" : ""}`}>{word}</span>
        </span>
      ))}
    </p>
  );
}

"use client";

import { useEffect, useRef } from "react";

/** Horizontal groups, each nudged a further 2% right by `.cc-group-N`. */
const GROUPS = ["", "cc-group-2", "cc-group-3", "cc-group-4", "cc-group-5"];
/** The vertical stack reuses the same groups, offset down instead of across. */
const COLLAPSE = ["", "collapse", "collapse-2", "collapse-3", "collapse-4"];

/** Scroll distance, in px, over which the pattern closes. */
const CLOSE_OVER = 150;

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

function PanelSet({ className }: { className?: string }) {
  return (
    <div className={className ? `pattern-group-1 ${className}` : "pattern-group-1"}>
      <div className="grid-panel panel-1" />
      <div className="grid-panel panel-2" />
      <div className="grid-panel panel-3" />
      <div className="grid-panel panel-4" />
    </div>
  );
}

/**
 * The hero's blue field: four 6rem panels per set, two sets per group, ten
 * groups offset against each other. They are all the same translucent blue —
 * the depth comes from `mix-blend-mode: multiply` stacking them up.
 *
 * Scrolling closes it: panel height and opacity run to zero over the first
 * 150px, which is what the published site does on scroll.
 */
export default function HeroPattern() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    const apply = () => {
      frame = 0;
      const progress = Math.min(window.scrollY / CLOSE_OVER, 1);
      el.style.setProperty("--pattern-open", String(1 - easeInOut(progress)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="pattern-wrapper">
      <div className="grid-pattern" ref={ref} aria-hidden="true">
        <div className="grid-pattern-wrapper">
          {GROUPS.map((modifier) => (
            <div className={modifier ? `group ${modifier}` : "group"} key={modifier || "base"}>
              <PanelSet />
              <PanelSet className="cc-absolute" />
            </div>
          ))}
          <div className="group-v">
            {GROUPS.map((modifier, i) => (
              <div
                className={`group align-right${modifier ? ` ${modifier}` : ""}`}
                key={modifier || "base"}
              >
                <PanelSet className={COLLAPSE[i]} />
                <PanelSet className={`cc-absolute ${COLLAPSE[i]}`.trim()} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

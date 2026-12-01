"use client";

import { useEffect, useId, useRef } from "react";

/**
 * The totem as inline SVG rather than `public/wordmark-mark.svg`, so the
 * asterisk can move on its own: the box is filled and the asterisk is a mask
 * knocked out of it, the same hole the file has, with a transform of its own.
 *
 * While `spinning`, the asterisk turns with the scroll position. It eases
 * toward its target rather than snapping to it, so a mouse wheel's coarse
 * steps read as one continuous turn, and when spinning stops (the word
 * reopens at the top) it eases back upright. Reduced motion leaves it still.
 *
 * Geometry is the file's own two subpaths, in its 24x40 window.
 */

const BOX = "M1.53853 0V40H22.9308V0H1.53853Z";
const ASTERISK =
  "M18.5517 16.3446L15.5883 18.5308L12.284 13.8175L8.97961 18.5308L5.96607 16.3446L9.27044 11.8736L4.02223 10.1722L5.33428 6.81932L10.3886 8.52081V2.78623H14.1292V8.52081L19.135 6.81932L20.4471 10.1722L15.2958 11.8736L18.5517 16.3446Z";

/** The point the arms balance on — equidistant from the top and lower tips. */
const CX = 12.27;
const CY = 10.9;

/** Degrees per pixel scrolled: a full turn every 1800px. */
const DEG_PER_PX = 0.2;

/** Share of the remaining distance covered each frame. */
const EASE = 0.12;

export default function TotemMark({
  className,
  spinning,
}: {
  className?: string;
  spinning: boolean;
}) {
  const maskId = `totem-${useId()}`;
  const starRef = useRef<SVGPathElement>(null);
  const angle = useRef(0);

  useEffect(() => {
    const star = starRef.current;
    if (!star) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* The loop only runs while there's ground to cover; a scroll restarts it. */
    let frame = 0;
    const tick = () => {
      const target = spinning ? window.scrollY * DEG_PER_PX : 0;
      const delta = target - angle.current;
      const settled = Math.abs(delta) < 0.05;
      angle.current = settled ? target : angle.current + delta * EASE;
      star.setAttribute("transform", `rotate(${angle.current.toFixed(2)} ${CX} ${CY})`);
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(frame);
    };
  }, [spinning]);

  return (
    <svg className={className} viewBox="0 0 24 40" width={24} height={40} aria-hidden="true">
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="40">
          <path d={BOX} fill="#fff" />
          <path ref={starRef} d={ASTERISK} fill="#000" />
        </mask>
      </defs>
      <path d={BOX} fill="#010611" mask={`url(#${maskId})`} />
    </svg>
  );
}

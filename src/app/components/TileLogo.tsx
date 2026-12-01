"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

/**
 * Optical sizing for the investment logos.
 *
 * Containing every logo in one fixed box makes that box's aspect the winner:
 * marks close to its ratio paint large, everything else paints small — a 3x
 * spread in painted area across this set, which reads as the grid being
 * mis-sized rather than as the logos differing.
 *
 * Sizing each box as k·√aspect by k÷√aspect holds width × height at k², so
 * every mark carries the same visual weight whatever its shape. The aspect is
 * read off the file once it loads, so swapping a logo needs no bookkeeping.
 */
const K = 3.52; // rem — a square mark lands at 3.52 × 3.52

export default function TileLogo({
  src,
  alt,
  scale,
}: {
  src: string;
  alt: string;
  /** Optical correction for a file that reads small at its measured size. */
  scale?: number;
}) {
  const [box, setBox] = useState<CSSProperties>();

  return (
    <span
      className="mx-tile__logo"
      style={scale ? { ...box, "--logo-trim": scale } as CSSProperties : box}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="240px"
        className="investment-logo"
        onLoad={(event) => {
          const { naturalWidth, naturalHeight } = event.currentTarget;
          if (!naturalWidth || !naturalHeight) return;
          const root = Math.sqrt(naturalWidth / naturalHeight);
          setBox({
            "--logo-w": `${(K * root).toFixed(2)}rem`,
            "--logo-h": `${(K / root).toFixed(2)}rem`,
          } as CSSProperties);
        }}
      />
    </span>
  );
}

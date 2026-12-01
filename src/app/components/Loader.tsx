"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The opening: the totem draws itself, fills, and the word comes out of it.
 *
 * After nea.com, where the wordmark is drawn on as a hairline outline over a
 * field of brand colour before the page is revealed. Here only the totem is
 * drawn: the asterisk is traced first, then the box around it, starting at the
 * top-right corner and running down, across the bottom, and up the left side.
 * After a beat the fill wipes down through the finished outline, and "matr" and "x" slide out from behind
 * it to spell the name, since the totem is the word's "i". The wordmark
 * re-centres as they arrive, so the totem starts centred on the field and the
 * whole word ends centred.
 *
 * The geometry is the wordmark's own subpaths, lifted out of
 * `public/wordmark-matr.svg`, whose path is the entire wordmark in a 0–139
 * coordinate space. The box has been rewritten to start at its top-right
 * corner, because the dash draw always begins where the path does.
 *
 * The draw is CSS, running on its own clock in `loader.css`, and on its own
 * ends `forwards` on hidden: if this component never mounts — JS off, a
 * hydration error, a bundle that fails — the overlay still clears itself and
 * the page underneath is reachable.
 *
 * With JS the ending is better: instead of fading where it stands, the
 * finished word flies into the nav and lands on the nav's own wordmark while
 * the field fades out around it. That needs the nav's position, which only
 * script can measure, so the hook takes over from the CSS ending — when it
 * has mounted in time and the nav is showing the whole word to land on.
 */

/** Must match the end of the curtain in loader.css. */
const RUNTIME_MS = 4050;

/** Must match the start of the curtain in loader.css: where the flight begins. */
const FLY_AT_MS = 3560;
/** FLY_AT_MS + FLY_MS is when the hero copy starts rising in loader.css. */
const FLY_MS = 900;
const FLY_EASE = "cubic-bezier(0.86, 0, 0.07, 1)"; /* the wordmark's own curve */

/**
 * Where the nav's totem starts, in this SVG's units. The nav wordmark is this
 * same drawing cut into three files, "matr" taking the first 91 units, so
 * pinning the totem's box pins the whole word.
 */
const TOTEM_X = 91;
const VIEWBOX_W = 139;
const VIEWBOX_H = 40;

const ASTERISK =
  "M109.552 16.3446L106.588 18.5308L103.284 13.8175L99.9796 18.5308L96.9661 16.3446L100.27 11.8736L95.0222 10.1722L96.3343 6.81932L101.389 8.52081V2.78623H105.129V8.52081L110.135 6.81932L111.447 10.1722L106.296 11.8736L109.552 16.3446Z";
/* Top-right → bottom-right → bottom-left → top-left → back to the start. */
const BOX = "M113.931 0V40H92.5385V0H113.931Z";

const M =
  "M0 36.0435V13.5673H5.4013L5.35768 16.7035C6.70801 14.5257 9.45211 13.1753 12.4142 13.1753C15.594 13.1753 17.5541 14.1337 18.9044 16.7035C20.3854 14.1772 23.1295 13.1753 26.3528 13.1753C32.1026 13.1753 33.6707 16.7907 33.6707 22.3662V36.0436H27.529V22.3227C27.529 19.4478 26.5272 17.7926 24.2186 17.7926C21.3002 17.7926 19.9062 20.0577 19.9062 24.9798V36.0436H13.7645V22.3227C13.7645 19.4478 12.6756 17.7926 10.4107 17.7926C7.4486 17.7926 6.1419 20.0577 6.1419 24.9798V36.0436H0V36.0435Z";
const A =
  "M44.5068 36.4792C39.5412 36.4792 36.3179 34.2577 36.3179 29.8583C36.3179 23.1939 44.3326 22.5404 51.2148 21.8436V20.711C51.2148 18.4461 49.8644 17.1829 47.5995 17.1829C45.0296 17.1829 43.6356 18.4461 43.5051 20.4498H37.1456C37.4506 15.6147 41.458 12.9577 47.6432 12.9577C50.9537 12.9577 53.3059 13.6547 55.0481 15.3099C56.834 17.0085 57.1825 18.9251 57.1825 23.1068V28.2903C57.1825 31.4265 57.3567 34.1706 57.7922 36.0438H52.2604C52.0862 34.9985 51.9992 34.0837 51.9555 33.2126C50.0826 35.3034 48.2094 36.4795 44.5071 36.4795L44.5068 36.4792Z";
const A_COUNTER =
  "M46.162 32.2977C49.3853 32.2977 51.2148 30.5552 51.2148 26.5044V25.764C46.9024 26.3303 42.7209 26.3739 42.7209 29.6843C42.7209 31.3829 44.1583 32.2978 46.162 32.2978V32.2977Z";
const T =
  "M69.3553 36.4356C66.4805 36.4356 64.7817 35.6515 63.6055 33.9092C62.7344 32.646 62.5166 31.3393 62.5166 28.3338V18.0976H59.2497V13.5674H62.5166V7.86127H68.6584V13.5674H72.7528V18.0976H68.6584V28.2031C68.6584 30.6423 69.5731 31.6005 71.3154 31.6005C71.6203 31.6005 72.0124 31.5571 72.7528 31.4698V36.0435C71.5766 36.3485 70.662 36.4356 69.3552 36.4356H69.3553Z";
const R =
  "M75.7403 36.0435V13.5673H81.5335L81.4899 16.9213C82.666 14.8305 84.6261 13.3495 87.1961 13.3495C87.893 13.3495 89.0256 13.3931 89.6789 13.5673V18.8813C89.0256 18.7072 88.3722 18.6635 87.6752 18.6635C83.755 18.6635 81.882 21.0157 81.882 26.5913V36.0435H75.7403Z";
const X =
  "M116.549 36.0438L123.082 24.5008L117.115 13.5676H124.346L126.393 17.9235C126.785 18.7075 127.134 19.7964 127.526 20.7112H127.831C128.223 19.7964 128.615 18.7946 129.05 17.9235L131.315 13.5676H137.936L132.013 24.5008L138.416 36.0438H131.141L128.876 31.2524C128.484 30.3812 128.005 29.118 127.657 28.1162H127.352C126.916 29.118 126.48 30.1198 125.958 31.1217L123.475 36.0438H116.549Z";

export default function Loader() {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    /*
     * Reduced motion collapses every duration to nothing, so there is no
     * opening to sit through: the overlay goes on the next tick and the page
     * is never locked.
     */
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { body } = document;
    const previous = body.style.overflow;
    const overlay = overlayRef.current;
    const mark = markRef.current;

    const finish = () => {
      body.style.overflow = previous;
      setDone(true);
    };

    if (!still) body.style.overflow = "hidden";

    /*
     * How far the CSS clock has got. A slow bundle can mount late, past the
     * point where the flight should already have started — then the CSS
     * ending plays as it would without JS.
     */
    const curtain = overlay
      ?.getAnimations?.()
      .find((a) => (a as CSSAnimation).animationName === "mx-opening-curtain");
    /* Unreadable clock: assume it has just started, as the timer always did. */
    const elapsed = curtain ? Number(curtain.currentTime) || 0 : 0;
    const navLogo = document.querySelector<HTMLElement>(".nav .logo");
    const canFly = !still && overlay && mark && curtain && navLogo && elapsed < FLY_AT_MS - 100;

    if (!canFly) {
      const timer = window.setTimeout(finish, still ? 0 : Math.max(0, RUNTIME_MS - elapsed));
      return () => {
        window.clearTimeout(timer);
        body.style.overflow = previous;
      };
    }

    /* The landing spot stays empty until the word arrives on it. */
    navLogo.style.visibility = "hidden";
    let flight: Animation[] = [];
    let ended = false;

    const land = () => {
      if (ended) return;
      ended = true;
      navLogo.style.visibility = "";
      finish();
    };

    const fly = () => {
      const totem = navLogo.querySelector(".logo-middle");
      const box = totem?.getBoundingClientRect();
      /*
       * Only land on a whole word. A page restored mid-scroll has the nav
       * collapsed to the mark alone, and there the CSS fade is the ending.
       */
      if (!box || !box.height || navLogo.classList.contains("is--collapsed")) {
        navLogo.style.visibility = "";
        window.setTimeout(land, RUNTIME_MS - FLY_AT_MS);
        return;
      }

      /* Take the ending over from loader.css: no curtain fade, no settle. */
      for (const a of [...overlay.getAnimations(), ...mark.getAnimations()]) {
        const name = (a as CSSAnimation).animationName;
        if (name === "mx-opening-curtain" || name === "mx-opening-settle") a.cancel();
      }

      const from = mark.getBoundingClientRect();
      const unit = box.height / VIEWBOX_H; /* nav px per SVG unit */
      const scale = (unit * VIEWBOX_W) / from.width;
      const dx = box.left - TOTEM_X * unit - from.left;
      const dy = box.top - from.top;

      flight = [
        mark.animate(
          [
            { transformOrigin: "0 0", transform: "none" },
            { transformOrigin: "0 0", transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
          ],
          { duration: FLY_MS, easing: FLY_EASE, fill: "forwards" },
        ),
        overlay.animate(
          [
            { backgroundColor: getComputedStyle(overlay).backgroundColor },
            { backgroundColor: "transparent" },
          ],
          {
            duration: FLY_MS * 0.8,
            easing: "ease",
            fill: "forwards",
          },
        ),
      ];
      flight[0].finished.then(land, () => {});
    };

    const timer = window.setTimeout(fly, FLY_AT_MS - elapsed);

    return () => {
      window.clearTimeout(timer);
      flight.forEach((a) => a.cancel());
      navLogo.style.visibility = "";
      body.style.overflow = previous;
    };
  }, []);

  /* Once it's over the overlay leaves the DOM rather than lingering hidden. */
  if (done) return null;

  return (
    <div className="mx-opening" aria-hidden="true" ref={overlayRef}>
      <svg className="mx-opening__wordmark" viewBox="0 0 139 40" fill="none" ref={markRef}>
        <defs>
          {/*
            Each half of the word is clipped to its own side of the box, so
            while it slides out it is hidden behind the totem rather than
            painted over it.
          */}
          <clipPath id="mx-opening-left">
            <rect x="-1" y="-1" width="93.5" height="42" />
          </clipPath>
          <clipPath id="mx-opening-right">
            <rect x="114" y="-1" width="26" height="42" />
          </clipPath>
          {/* The fill's wipe: a rect over the box, grown downward in loader.css. */}
          <clipPath id="mx-opening-wipe">
            <rect className="mx-opening__wipe" x="92" y="-1" width="22.5" height="42" />
          </clipPath>
        </defs>
        <g className="mx-opening__word">
          <g clipPath="url(#mx-opening-left)">
            <path
              className="mx-opening__letters mx-opening__letters--left"
              d={`${M}${A}${A_COUNTER}${T}${R}`}
              fillRule="evenodd"
            />
          </g>
          <g clipPath="url(#mx-opening-right)">
            <path
              className="mx-opening__letters mx-opening__letters--right"
              d={X}
            />
          </g>
          {/*
            pathLength normalises each path to 1 unit, so the dash array that
            drives the draw is the same literal for both and neither has to
            have its real length measured.
          */}
          <path
            className="mx-opening__stroke mx-opening__stroke--asterisk"
            d={ASTERISK}
            pathLength={1}
          />
          <path
            className="mx-opening__stroke mx-opening__stroke--box"
            d={BOX}
            pathLength={1}
          />
          {/* The solid mark the outline resolves into — evenodd cuts the hole. */}
          <path
            className="mx-opening__fill"
            d={`${BOX}${ASTERISK}`}
            fillRule="evenodd"
            clipPath="url(#mx-opening-wipe)"
          />
        </g>
      </svg>
    </div>
  );
}

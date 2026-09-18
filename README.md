# matrix.vc

The Matrix site as a Next.js 16 App Router app. It's a port of the published
matrix.vc page, matched against the live site rather than approximated: at
1440px and 390px every measured element lands on the same coordinates.

## Run

```bash
npm run dev     # http://localhost:3000
npm run build   # static prerender
npm run lint
```

## Structure

| Path | What's in it |
| --- | --- |
| `src/app/matrix.css` | The design system, ported from the live stylesheet: tokens, type scale, layout grid, hero pattern, section rules, breakpoints. |
| `src/app/interactions.css` | What Webflow drove from its interactions engine, restated as CSS that React sets through custom properties. Also holds the grid placement Webflow emitted as per-node `#w-node-…` rules. |
| `src/app/components/` | One component per section, plus `SiteNav`, `Wordmark` and `HeroPattern`. |
| `src/lib/content.ts` | Every string, person, company and office on the page. The seam a CMS would plug into. |
| `public/wordmark-*.svg` | The three pieces of the wordmark: `matr`, the mark, the `x`. Rendered small in the nav and full-width in the footer. |

## How it scales

The whole layout rides on a fluid root font-size — `16 * (100vw / <design
width>)`, with the design width stepping down at 991/767/479px and locking to
16px past 1440px. Every `rem` resolves against it, so one set of rules covers
every viewport. Change a breakpoint's divisor and that whole range rescales.

## Brand palette

`matrix.css` carries the brand tokens: `--deep-space-blue` (#010611),
`--canvas` (#F6F6F6), and `--b1` … `--b7`, the light blue the hero artwork is
built from plus its multiplied densities. Per the brand guidelines the blues
stay on the artwork and on light interaction states — the portfolio's expanding
rows are the one interaction that uses B1.

## The hero pattern

Eighty panels in one translucent blue (`#c5e5f3`), in ten groups offset against
each other by 2% steps. The depth is `mix-blend-mode: multiply` stacking them
up, not ten different blues. `HeroPattern` sets `--pattern-open` from 1 to 0
over the first 150px of scroll; panel height and opacity follow it, so the field
closes as you leave the fold.

## Assets and licensing

Fonts (Unica 77 LL), team portraits, investment logos and office photography are
still served from the matrix.vc CDN. To bring them in-house, drop the files into
`public/` and repoint `TEAM_ASSET` / `SITE_ASSET` in `src/lib/content.ts` and the
`@font-face` rules at the top of `matrix.css`. Confirm the Unica 77 webfont
licence covers self-hosting before moving the fonts.

## Known differences from the live page

- The portfolio list carries 147 companies to the live page's 146 — the extra is
  Reach, which is in the team data this repo was seeded from.
- Office photos render 2px taller, from the declared aspect ratio versus the
  source file's intrinsic one.
- There's no News section. The live page doesn't have one; it can be rebuilt in
  this design language if it's wanted.

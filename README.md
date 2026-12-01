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
| `src/app/loader.css` | The opening sequence — the totem drawing itself in. Not part of the port; see [The opening](#the-opening). |
| `src/app/articles.css` | Promoted articles, the company panel and the article page. Not part of the port; see [Articles](#articles). |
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

## The opening

Currently switched off: `<Loader />` and the `loader.css` import are commented
out in `src/app/layout.tsx`, which also stops the hero copy's word reveal.
Uncomment them to bring both back.

After nea.com, where the wordmark is drawn on as a hairline outline over a
field of brand colour before the page is revealed. NEA's mark is an outline to
begin with, so the draw is the whole effect; the Matrix totem is solid, so the
draw resolves into it — outline, then fill.

The schedule is in `loader.css`, laid out as a diagram at the top of the file.
The totem's geometry is its two subpaths, lifted out of
`public/wordmark-mark.svg`: that file is the whole wordmark clipped to a 24x40
window, so stroking it as shipped would draw the neighbouring letters too.
`pathLength="1"` normalises both paths so one dash literal drives both draws.

It is all CSS, on its own clock, ending `forwards` on hidden. `Loader.tsx` only
locks the scroll and drops the overlay from the DOM afterwards — with
JavaScript disabled the sequence still clears itself and the page underneath is
reachable. Reduced motion skips it. The hold before the curtain is deliberate:
without it the fill lands while the curtain is already going and the finished
mark is never seen standing still.

Timings live in `loader.css`; `RUNTIME_MS` in `Loader.tsx` has to match the end
of the curtain. It runs on every full page load, as NEA's does.

## Articles

Not part of the port. All of it is edited in `src/lib/content.ts`:

- **Add an article:** add an entry to `articles`. It gets a page at
  `/articles/<slug>`, with just a title, publish date and body.
- **List it on a company:** set `company` to the name used in the portfolio.
  The company's panel shows any number of articles, newest first, and hides the
  News section when there are none.
- **Promote it:** add its slug to `promotedSlugs`. The first three show above
  the fold on the homepage; leave the list empty to hide the block.

Clicking a row in the portfolio list opens `CompanyPanel`, a native `<dialog>`.

## Company profiles

`src/lib/companyProfiles.ts` holds each company's logo, description and outcome
badge, keyed by name. Descriptions marked `isDraft` show with a DRAFT tag in
development and are left out of production builds; delete the flag to approve one.

**Milestones** come from `founded`, `partnered` and `ipo` in the profile, plus the
acquisition year in `badge`; anything unknown is left out, and with none the
section hides.

**Logos** live in `public/logos/{slug}.svg`, or `.png` where no clean SVG exists.
SVGs use one `fill="currentColor"`, a tight `viewBox` and no width or height, and
must contain no scripts, embedded rasters or `<style>` blocks, because
`CompanyLogo` inlines them. The logo stands in for the company name; a missing or
failed logo shows the name instead.

**Descriptions** are one declarative sentence, present tense, 6–14 words, ending
in a period. They start with the company name and a concrete verb, never "is a",
"provides", "offers" or "builds solutions". Avoid: platform (unless nothing else
is accurate), solutions, leading, innovative, revolutionary, next-generation,
AI-powered, seamless, empower. Acquired and public companies stay in the present
tense; the outcome goes in the badge ("Acquired by Meta · 2014", "NYSE: HUBS").

## Assets and licensing

Fonts (Unica 77 LL), team portraits, investment logos and office photography are
still served from the matrix.vc CDN. To bring them in-house, drop the files into
`public/` and repoint `TEAM_ASSET` / `SITE_ASSET` in `src/lib/content.ts` and the
`@font-face` rules at the top of `matrix.css`. Confirm the Unica 77 webfont
licence covers self-hosting before moving the fonts.

## Known differences from the live page

- The opening sequence is an addition, not part of the port — the live page
  loads straight in. Removing `<Loader />` and the `loader.css` import from
  `src/app/layout.tsx` takes the site back to that.
- The portfolio list carries 147 companies to the live page's 146 — the extra is
  Reach, which is in the team data this repo was seeded from.
- Office photos render 2px taller, from the declared aspect ratio versus the
  source file's intrinsic one.
- There's no News section. The live page doesn't have one; it can be rebuilt in
  this design language if it's wanted.

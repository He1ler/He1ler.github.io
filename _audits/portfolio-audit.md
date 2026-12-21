# Portfolio audit: he1ler.github.io

Audited 2026-12-21 against the live site (identical to local `index.html`, SHA-1 match) and the repo at `main` (last commit P-72).
Methods: file reads, `curl` against the live site, and headless Chrome driven over the DevTools Protocol with a phone profile
(390x844, DPR 3), run unthrottled and on slow 4G (1.6 Mbps, 150 ms RTT) with 4x CPU throttling.

## Verdict

The site is technically solid. Every one of the 350 local references resolves. The 98 clips all have posters, and the
media follow the encode rules. Reduced motion is respected. Each project card follows the same pattern: role, team and
platform chips, a description, a gallery and a "Features & tech" list. As a hiring tool it undersells the owner. The hero
never says "Lead Unity Developer" and names no studio, years or shipped titles. None of the 32 projects links to a store
page or shows a release date or a result, even though Countryballs: Power Protocol is live on Steam with a Mostly
Positive rating. The page is also very heavy: a phone downloads 4.3 MB before the user scrolls (97 % of it video posters),
and a quick scroll through the page pulls about 47 MB. It is long too: 36,700 px on a phone, about 43 screens of 32
equally weighted projects. Fix positioning and proof first, then poster loading, then cut the page down to 6–8 case
studies with a compact "more games" grid.

## Scorecard

| Area | Score | Why |
|---|---|---|
| Positioning & first impression | 4/10 | The hero gives the name and "Crafted with Unity, C#, and passion". It shows no role, seniority, studio or shipped proof, and has 6 competing buttons. |
| Content & IA | 5/10 | The per-project structure is rich and consistent. But there are 32 equally weighted sections, no store links, dates, studios or results, and a placeholder DLC blurb. |
| Performance | 4/10 | First load is 4.27 MB, of which 98 posters fetched eagerly make up 4.28 MB. DOMContentLoaded comes at 15.9 s on slow 4G, and a quick scroll pulls 47 MB. |
| Integrity | 9/10 | All 350 local references exist, no media file is unused, and the `?v=` values are consistent. Minor issues: 7 alt texts end in a backslash, and the icon CDN links are unpinned. |
| Accessibility | 6/10 | Reduced motion, keyboard-operable tiles, aria-labels and `<details>` are good. The modal is not a dialog and has no focus handling, and there are pulsing low-contrast separators and no skip link. |
| SEO & sharing | 5/10 | Title, description, canonical and OG tags are fine. The OG image is stale, and there is no JSON-LD, sitemap, robots.txt, touch icon or custom 404. `CLAUDE.md` is publicly served. |
| CV page | 7/10 | Clean and print-ready, and the PDF is current. The headline undersells "Lead", the full-time teaching role reads ambiguously next to the lead role, and it links a personal Steam profile. |
| Trust & conversion | 4/10 | Contact is email only. There are no store badges, review scores, studio names or testimonials, and the GitHub profile is thin. |

## Findings, ranked by impact

### 1. No proof of shipped outcomes. Severity: critical
- **Evidence:** `index.html` has only 3 external `href`s, the hero social pills at lines 140, 150 and 160. None of the 32
  project sections links anywhere. "Raccoons", "Winaaagame" and "KNK" appear 0 times on the page; the CV names the
  employers. No project shows a release date, installs, rating or review count. The private brief has none of these either,
  so the gap starts at the source. Meanwhile Countryballs: Power Protocol is live on Steam
  (store.steampowered.com/app/3780060, released 29 Jul 2025, Windows and macOS, 79 % of 183 reviews positive ("Mostly
  Positive") as of 2026-12-21), with the Secret Technologies DLC sold separately.
- **Fix:** Add a "Shipped" line to each project: studio or publisher, year, store badge links (Steam, Google Play, App
  Store), and one result where public (review score, installs, rating, "featured by", or "soft launch, D1 xx %"). Use
  public numbers only and re-check them before each update.
- **Effort:** S per project. M to gather all the data.

### 2. The hero does not position the owner. Severity: high
- **Evidence:** `index.html:134-135` contains only the `h1` name and "Crafted with Unity, C#, and passion". On a 390 px
  phone the first screen shows the name, 3 social pills and 3 CTAs, and nothing a recruiter can evaluate. The About text
  (`index.html:203-209`) is generic ("passionate", "shine brighter"). The `<title>` says "Unity Game Developer", while the
  CV experience says "Lead Unity Developer".
- **Fix:** Use a headline like "Lead Unity Developer: mobile and PC strategy games". Add a proof line like "5+ years ·
  leads teams of up to 10 · shipped on Steam, Google Play and App Store". Add a row of 3–4 shipped-title logos or store
  badges. Keep one primary CTA ("See shipped games") and one secondary ("Download CV"); move GitHub and LinkedIn into a
  small icon row. Rewrite About as 3 facts: what you lead, what you have shipped, what you are looking for.
- **Effort:** S.

### 3. Video posters download eagerly and delay the whole page. Severity: high
- **Evidence:** On a measured phone-profile first load, with only the hero visible, the page made 115 requests totalling
  4.27 MB. 98 poster JPGs made up 4.28 MB of that (the per-file sizes on disk add to slightly more than the
  transfer-size total). Browsers fetch `poster` even with `preload="none"`, and a control page confirmed it. On slow 4G
  with 4x CPU: FCP and LCP (the `h1` text) at 3.5 s, DOMContentLoaded at 15.9 s, load at 22 s, 14.4 s of main-thread
  task time. Because `main.js` starts everything on DOMContentLoaded and `.fade-in` starts at `opacity: 0`
  (`animations.css:21-29`), About, every project and Contact stay invisible, and galleries stay uninitialized, for about
  16 s on a slow phone.
- **Fix:** Put the poster in `data-poster` and set it from an IntersectionObserver with a `rootMargin` of about 800 px.
  Alternatively, render the tile as `<img loading="lazy">` and swap in the `<video>` when it plays. Do not hide content
  until JS runs: add a `js` class to `<html>` in an inline head script and scope `.fade-in` to `.js .fade-in`, or drop the
  fade. Expected first load: under 150 KB.
- **Effort:** S–M.

### 4. Inline autoplay streams full clips on mobile data. Severity: high
- **Evidence:** A quick scroll on the phone profile (1.5 s per screen) downloaded 22 MP4s totalling 40 MB, 47.4 MB in
  all. Clips are up to 7.8 MB (`Videos/ThroneSiege/ThroneSiege2.mp4`). The Save-Data check (`main.js:95`) does nothing on
  iOS, which has no `navigator.connection`, and Save-Data is rarely enabled on Android.
- **Fix:** Encode a preview loop per tile (long side ≤ 480 px, 4–6 s, ≤ 500 KB, no audio) and keep the full clip for
  the modal only. On phones, play only the single most visible tile, or use tap-to-play with the poster.
- **Effort:** M (ffmpeg batch).

### 5. Too many equally weighted projects. Severity: high
- **Evidence:** 32 project sections, a phone page height of 36,678 px, about 2,000 DOM elements and 239 media items. The
  Countryballs Steam gallery alone has 29 items (21 images and 8 clips). 12 hyper-casual titles, 4 idle tycoons and 3
  military-casual titles get the same full treatment as the flagships. A recruiter skimming for 30 seconds sees the hero,
  the Featured strip and maybe one project.
- **Fix:** Keep 6–8 case studies: Throne Siege; Countryballs as one section covering Steam, the DLC and Mobile, with NWO
  framed as "the engine's first build"; Math Solitaire; Grid Guardians; KidsProject; The Last Outpost. Show the rest as a
  compact "More games" grid (one thumbnail, one line and 3 tags each, opening the modal), and collapse early work. Cap
  each gallery at 6–8 items with the best clip first.
- **Effort:** M–L.

### 6. Placeholder copy in the DLC section. Severity: medium
- **Evidence:** `index.html:891-893` says only that this is downloadable content for the base game ("See the trailer and
  screenshots below"). It is the only project with no `Features & tech` block, and its tags are a copy of the base game's.
- **Fix:** Merge it into the Countryballs section as a sub-block: what the DLC adds, what you built for it, and the Steam
  link.
- **Effort:** S.

### 7. Stale social preview. Severity: medium
- **Evidence:** `og-image.jpg` (1200x630) shows Train 3D, Block & Blocks and Crush and Create, the oldest hyper-casual
  prototypes, under the tagline "Unity Game Developer". Every LinkedIn or Slack share of the site shows these.
- **Fix:** Regenerate it with Throne Siege, Countryballs and Math Solitaire and the text "Lead Unity Developer".
- **Effort:** S.

### 8. SEO and discoverability basics are missing. Severity: medium
- **Evidence:** `/robots.txt`, `/sitemap.xml`, `/favicon.ico`, `/apple-touch-icon.png` and `/404.html` all return 404.
  The favicon is a data-URI SVG only. There is no `application/ld+json` and no `twitter:card`. A web search for "Denys
  Korolchuk" Unity developer returned none of his pages (one search engine only).
- **Fix:**
  - Add robots.txt with a sitemap line, and a sitemap listing `/` and `/cv.html`.
  - Add `favicon.svg`, `favicon.ico` and a 180 px `apple-touch-icon.png`.
  - Add a styled `404.html` that links home.
  - Add JSON-LD `Person` (name, jobTitle, worksFor, url, `sameAs`: LinkedIn and GitHub).
  - Add `twitter:card=summary_large_image`.
  - Verify the site in Google Search Console.
- **Effort:** S.

### 9. The media modal is not accessible. Severity: medium
- **Evidence:** `#mediaModal` (`index.html:56-80`) has no `role="dialog"`, `aria-modal` or label. The close control is a
  `<div onclick>` and cannot get focus. `openModal` (`modal.js:35-70`) does not move focus into the modal, trap it, or
  return it to the tile. `#modalImage` has `alt="Modal Content"`. The page keeps scrolling behind the modal.
- **Fix:** Switch to a native `<dialog>` with `showModal()`, which provides Esc, inert background and focus containment.
  Use a real `<button>` to close, set the alt from the tile's label, and restore focus on close.
- **Effort:** S–M.

### 10. Skill claims don't match the evidence. Severity: medium
- **Evidence:** About lists HDRP, VFX Graph, Post-Processing and ECS (`index.html:224-260`), but none of the 32 projects
  shows them in its tags or details. The CV headline says "Unity Game Developer" while the role held is Lead, and the
  site never names the employers.
- **Fix:** Use one headline everywhere (hero, `<title>`, OG image, CV, LinkedIn). List only skills a project shows, or
  add the project that shows them. Name the studios.
- **Effort:** S.

### 11. Weak trust signals. Severity: medium
- **Evidence:** The GitHub profile has the display name "Heller", no bio, and its website field points to LinkedIn
  rather than the portfolio. It has 11 public repos: 3 forks, 0 stars, the newest code repo from 2023, and no READMEs or
  pinned samples. The Steam pill (`index.html:160`) opens a personal gaming profile (persona "Heller"), not a game. The
  Contact section offers email only. There are no testimonials.
- **Fix:**
  - Replace the Steam pill with the Countryballs store link.
  - Add a GitHub profile README, a bio and the portfolio URL.
  - Publish 2–3 small, clean code samples, where the employer agrees or the code is your own: a Zenject and UniTask
    state machine, an Editor tool, the level-balance simulator idea. Pin them.
  - Add 2–3 short LinkedIn recommendations to the site as quotes.
  - Add availability, time zone and LinkedIn to Contact.
- **Effort:** M.

### 12. An internal file is publicly served. Severity: medium-low
- **Evidence:** `https://he1ler.github.io/CLAUDE.md` returns 200 (5 KB of internal notes, including local disk paths).
- **Fix:** Add `_config.yml` with `exclude: [CLAUDE.md, tailwind.input.css, tailwind.config.js]`, or move the notes
  into `.claude/`. Folders that start with `_` (such as `_audits/`) are not published while Pages builds with Jekyll
  (there is no `.nojekyll`). Check `/_audits/portfolio-audit.md` returns 404 after the push. The GitHub repo itself is
  public, so anything committed here is readable on github.com regardless.
- **Effort:** S.

### 13. Ambiguities on the CV. Severity: low-medium
- **Evidence:** `cv.html` lists a full-time, on-site teaching role (Aug 2026 – present) at the same time as Lead Unity
  Developer (2024 – present), and the header says "Ukraine · Remote". The title is "Unity Game Developer". The links
  include the personal Steam profile. The bullets have no results. The PDF (2 pages, 94 KB) matches `cv.html`.
- **Fix:** Use the title "Lead Unity Developer". State the employment type for each role (full-time, part-time or
  contract) and current availability. Replace the Steam profile with the game's store page. Add one public number to the
  Raccoons Games role (for example the Steam review score or titles shipped).
- **Effort:** S.

### 14. Smaller accessibility issues. Severity: low
- **Evidence:**
  - Category separators use `animate-pulse` (opacity down to 0.5). At the dimmest frame the red-400 text is about
    2.3:1, below 3:1 for large text.
  - The hamburger button has `focus:outline-none` (`index.html:104`).
  - There is no skip link.
  - Gallery and Featured loops have no pause control (WCAG 2.2.2), though they stay still under reduced motion.
  - Footer `text-gray-500` at xs size is about 4.2:1.
  - Seven alt texts end in a stray backslash (`index.html:497-551`, Throne Siege screenshots 1–7).
  - The alts are generic ("X screenshot N").
- **Fix:** Static separators, a visible focus ring, a skip link, a pause toggle, `text-gray-400` in the footer, fix the
  backslashes, and alt text that describes what each shot shows (for example "battle with 7 units per cell").
- **Effort:** S.

### 15. Constant desktop effects. Severity: low
- **Evidence:** particles.js 2.0.0 (unmaintained) runs an endless animation loop even after the hero scrolls out of
  view, and its default `line_linked` draws lines across the hero text and buttons (visible in screenshots). On desktop,
  32 `.border-glow` box-shadow animations and 2 full-viewport animated gradients (`main.css:13-60`) repaint constantly.
  Phones already turn these off (`main.css:690-699`).
- **Fix:** Remove the particles, or pause them when the hero leaves the viewport and set `line_linked: false`. Use a
  static glow.
- **Effort:** S.

### 16. Featured strip choices. Severity: low
- **Evidence:** On phones the one-liner is hidden (`main.css:476-478`). The NWO card's line ("2D grand-strategy on a
  real-world map.") repeats Countryballs, so 2 of 4 cards are the same genre.
- **Fix:** Show a short one-liner on phones too. Swap NWO for Math Solitaire or Grid Guardians to show range (puzzle and
  live-ops).
- **Effort:** S.

### 17. Loading details. Severity: low
- **Evidence:**
  - 5 render-blocking stylesheets: the Swiper CSS from jsDelivr (4 KB gzipped, an extra origin) plus 4 local files
    (about 9 KB gzipped).
  - Swiper (37 KB gzipped) runs 32 instances.
  - devicon icon URLs are unpinned (`gh/devicons/devicon/icons/...` without `@version`).
  - The GitHub icon is black on a near-black pill.
  - `cv.html` uses `?v=20261005j` while `index.html` uses `?v=20261011` for the shared `email.js`.
- **Fix:**
  - Merge the local CSS into one file.
  - Self-host the Swiper CSS, or move to CSS scroll-snap carousels, which removes 42 KB gzipped of JS together with
    dropping particles.
  - Pin the icon versions, use a white GitHub icon, and use one `?v=` value on both pages.
- **Effort:** S–M.

### 18. No analytics. Severity: low
- **Evidence:** No analytics script on either page, so there is no way to know whether recruiters visit, which projects
  they open, or whether they download the CV.
- **Fix:** Add a cookieless, privacy-friendly counter (GoatCounter or Cloudflare Web Analytics) with events for the CV
  PDF and store-link clicks.
- **Effort:** S.

### What already works
- All 350 local references (`src`, `poster`, `openModal`, CSS and JS across `index.html` and `cv.html`) exist, and no
  file under `Images/` or `Videos/` is unused.
- All 239 JPGs are within the size limits (images ≤ 1600 px, posters ≤ 960 px on the long side).
- Images are lazy and use `decoding="async"`. Tiles reserve their space through `--ar`, so layout does not jump.
- LCP is the `h1` text: 0.95 s unthrottled, 3.5 s throttled.
- HTML is served gzipped (26 KB over the wire for 251 KB), with HSTS, SRI on the CDN scripts and a pinned Swiper version.
- Respects reduced motion, and phones turn off the overlay and glow animations.
- Gallery tiles are focusable and open with Enter or Space, and carry descriptive aria-labels.
- The CV is print-ready and linked from the nav and the hero.

## Improvement plan

### Phase 1: quick wins (≤ 1 day)
- [ ] Hero: "Lead Unity Developer" headline, a proof line, one primary CTA ("See shipped games") and a secondary
      "Download CV".
- [ ] Add the Countryballs Steam link and review summary, merge the DLC section into it, and add studio and year chips to
      the flagship projects.
- [ ] Load posters lazily (`data-poster` plus IntersectionObserver) and stop hiding `.fade-in` content before JS runs.
- [ ] Replace the Steam profile pill (site and CV) with the game's store page, and fix the GitHub icon contrast.
- [ ] Regenerate `og-image.jpg` with the flagships, and add `twitter:card`.
- [ ] Add robots.txt, sitemap.xml, favicon.svg and favicon.ico, apple-touch-icon.png, 404.html and JSON-LD `Person`.
- [ ] Stop publishing `CLAUDE.md` (`_config.yml` exclude).
- [ ] Fix the 7 alt backslashes, remove `focus:outline-none`, add a skip link, make the separators static.
- [ ] CV: "Lead Unity Developer" title, employment type and availability for each role, then regenerate the PDF.
- [ ] Swap NWO out of Featured for Math Solitaire or Grid Guardians.

### Phase 2: next 1–2 weeks
- [ ] Build a proof sheet for every project: store URL, release date, studio or publisher, your period, and public
      results (reviews, installs, rating). Add it to the private brief first.
- [ ] Restructure into 6–8 case studies (problem → what I owned → result → tech, one hero clip first), a compact "More
      games" grid, and collapsed early work. Cap galleries at 6–8 items.
- [ ] Encode preview loops (≤ 480 px, ≤ 500 KB) for tiles and Featured, keep full clips modal-only, and play one at a
      time on phones.
- [ ] Rebuild the modal on `<dialog>` with focus handling, add a button close and a pause toggle for loops.
- [ ] Align About and Skills with the evidence (drop HDRP, VFX Graph and ECS, or show them).
- [ ] Add cookieless analytics, with events for CV downloads and store-link clicks.
- [ ] GitHub: profile README, bio, website set to the portfolio, 2–3 pinned code samples with READMEs and GIFs.
- [ ] Add availability, time zone and LinkedIn to the Contact section.

### Phase 3: longer-term
- [ ] One page per flagship (for example `/projects/countryballs.html`) for deep links and search; keep the home page as
      a curated overview.
- [ ] A 60–90 s showreel at the top: poster only until clicked, hosted on YouTube or self-hosted at ≤ 15 MB.
- [ ] 2–3 short technical write-ups, for example tick-based simulation at 166 nations, a Python simulator that tuned 300
      levels, and shipping through a Unity 6 upgrade.
- [ ] Testimonials from leads or publishers, and studio logos with permission.
- [ ] Remove particles.js and Swiper in favour of CSS scroll-snap carousels, and merge the CSS into one file.
- [ ] Update `CLAUDE.md` facts (it says 68 clips and 174 MB; the site now has 98 clips and about 285 MB, in 3,872 lines
      of `index.html`).

## Not checked
- Real devices: iOS Safari, low-end Android. A screen-reader pass. No Lighthouse run (not installed, and not downloaded
  for this audit).
- Google index status (needs Search Console). LinkedIn is covered in `linkedin-audit.md`.
- Store listings other than Countryballs on Steam. A third-party page lists "Throne Siege: RTS Strategy" under Plushy
  Bug LTD. "NWO" may be "Global Protocol: New World Order" on Steam. Both are unverified: the owner should confirm them
  and collect the links.
- Whether the focus outline on gallery tiles is clipped by Swiper's `overflow: hidden`.

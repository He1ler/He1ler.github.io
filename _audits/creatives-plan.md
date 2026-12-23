# Creatives & style plan — 2026-12-21

Companion to `creatives-catalog.csv` (every creative found) and `portfolio-audit.md` (site issues).
Nothing on the site has been changed yet; this is the plan.

## 1. The catalog: `creatives-catalog.csv`

1,038 rows: 239 already on the site, 470 local (repos, `_originals`, builds, desktop), 329 web (Steam,
App Store, Google Play, YouTube, ad-library searches). Open it in Excel and filter.

| Column | Meaning |
|---|---|
| project | site section id (site order; `epic-ukraine` = not on site yet) |
| source | `site`, `local-originals`, `local-repo`, `local-other`, `local-builds`, `steam`, `app-store`, `google-play`, `youtube`, `ad-library`, `other` |
| kind | trailer, gameplay-video, ad-creative, store-screenshot, screenshot, key-art, header, capsule, icon, ui-mockup, concept-art, gif, playable, webgl-build, apk, doc, store-page, ad-library-search, link |
| location | absolute path or URL. `*` = a whole set (one row per noisy folder); `file.rar::inner/path` = inside an archive (not extracted) |
| on_site | y / n (for repo files a best guess: site clips were re-encoded) |
| quality | A portfolio-ready · B usable after crop/trim/encode · C raw/dev material |
| notes | trim hints, "UNCONFIRMED listing", publisher credit, etc. |

Useful filters: `on_site = n` + `quality = A`; `kind = trailer`; `notes` contains `owner-confirmed` (listings
matched by title and confirmed by the owner from memory). Store media belongs to the publisher: use it with credit ("Developed for KNK DEVELOP").
Steam trailers are HLS streams now (no mp4); use the YouTube copies or the Steam widget.

## 2. Where creatives come from

| Source | What is there | Projects |
|---|---|---|
| Site (`Images/`, `Videos/`) | 141 images, 98 clips | all but EpicUkraine |
| `_originals` | 93 raw files behind the site media | Countryballs, Kids, NWO, Math, Throne, Grid |
| Repo `Recordings\` (Unity Recorder output) | gameplay clips, stills, store screenshots, ad creatives | Throne Siege, Math Solitaire, Countryballs, Grid Guardians, UnboltMe, EpicUkraine |
| Repo design material | 17 Figma UI mockups, art-direction before/after, reskin PSDs/GIFs | Throne Siege |
| Ad creatives + playable | 25 video ads (1:1, 4:5, 9:16, 16:9), HTML5 playable (`Playable\dist`, 2.5 MB) | Math Solitaire |
| Builds | 27 APKs, 1 WebGL build (Throne `Web\`) | most old projects: APK is the only artefact |
| Steam | screenshots, trailers, key art (library hero, capsule, header, logo) | Countryballs, its DLC, NWO |
| App Store / Google Play | screenshots, icons, feature graphics | Countryballs Mobile, Grid Guardians, Tinyfront, Walk Safe, Last Outpost (iOS), UnboltMe (iOS), + unconfirmed |
| YouTube (official) | Countryballs `yTZ5IoxGPMI`, `zN_Yux-Gj4M`; Grid Guardians `2BTCuRgxa6w`, `EJxewPHqpq8`; Last Outpost `07fZZHg4ieE` (Stfalcon) | |
| Ad libraries | 34 Meta / Google Ads Transparency search links: publishers' video ads to look at | published titles |

Nothing new anywhere (site media is all there is): Tank Hunter, Pet Cafe, House Builder, Phunky Pharmacy,
Desert Invasion, Jelly Guns, Rainbow Race, Ball Blast, Synchro, Color Puzzle, Block & Blocks, Train 3D,
Void Island, Fall of Winnterwall (only a design deck).

## 3. Key findings

1. **The Throne Siege repo ships as "Tinyfront: Battle Cards"** (Google Play, RexGround,
   `com.rg.tinyfront`) with new bright-cartoon art. The site shows the older dark/pixel art. The new art
   is in the Figma mockups, `WinGameplayArena1/2.mp4` and `LoadingScreen.png` (Tinyfront key art). The art
   change itself (`arena3_attack_old_vs_new.jpg`, UnitsReskin GIF) is the best case-study material in the
   catalog. A "Throne Siege" Play listing by Plushy Bug also exists (owner-confirmed). Decision: show it as Tinyfront.
2. **Math Solitaire is the biggest unused pool** (151 A/B local items, 0 images on site). The 41 skin
   screenshots (photo backgrounds: water lilies, cherry blossom, Venice, seashells…) are the most
   eye-catching images you own; the 25 ad creatives and the playable ad prove UA/monetization work.
3. **Countryballs has real key art and trailers**: Steam library hero, capsule, logo, 22 store
   screenshots, 2 official YouTube trailers. Locally: 15 Zombie-mode clips, 5 v3.0 clips (2560x1600),
   4K DLC stills — none on the site.
4. **NWO** is on Steam as "NWO - Anarchy Collapsed" (coming soon): key art, logo, 2 trailers, 14 shots.
5. **Grid Guardians** has 0 images on site but 36 Play screenshots, iOS screenshots and 2 official
   trailers — the largest web win after Countryballs; it deserves Flagship tier.
6. **Last Outpost and KidsProject** have nothing new locally, but store screenshots (iOS / Walk Safe on
   Play) and a Stfalcon trailer exist.
7. **Avoid in picks:** FPS/debug overlays (Throne `Movie_003`), test ad banners ("This is a Test Adaptive
   Banner" in Math `FeatureMovie_002`), cheat panels, non-English UI (check the `Countryballs2` clip
   poster), ad-caption frames as gallery items.

## 4. Per-project picks (site order)

### Flagship

| Project | On site (img/vid) | Best unused | Do | Hero pick |
|---|---|---|---|---|
| Throne Siege / Tinyfront | 7 / 13 (old art) | `WinGameplayArena1.mp4` 343 s, `WinGameplayArena2.mp4` 276 s (1080x1920); `Movie_001/002/004` (cards, collection, challenge); 17 Figma mockups; old-vs-new art JPG + reskin GIF; Tinyfront Play screenshots | Decide the name. Cut 3 × 15–25 s from the win matches, replace the oldest clips; add a 6-mockup "UI system" strip and the before/after | Arena battle cut, poster `LoadingScreen.png` |
| Countryballs (Steam) | 21 / 8 | Steam library hero + capsule + logo; 22 Steam shots; YouTube trailers; Zombie ×15, v3.0 ×5 clips; 7680x4320 stills | Trailer first (click-to-play), gallery capped at 8 (5 best Steam shots, 2 Zombie, 1 v3.0), Steam link + "79 % of 183 reviews" | YouTube `yTZ5IoxGPMI` + library hero |
| Secret Technologies DLC | 4 / 2 | Steam DLC header + trailer; 8 DLC stills 3840x2160; 4 DLC GIFs; 3 DLC clips | Merge into the Countryballs section as a sub-block with real copy | DLC trailer |
| Countryballs (Mobile) | 9 / 2 | Play + iOS screenshots, icon; 2778x1284 captures | Store badges + "500K+ installs, 4.0★"; app icon by the title; consider one "PC & mobile" case study with the Steam version | Play feature screenshot |
| NWO | 13 / 7 | Steam key art, logo, library hero, 2 trailers, 14 shots; `Recordings.rar` (5 movies, not extracted) | Confirm name, add wishlist link, trailer first, gallery 8 | Steam trailer + library hero |
| Math Solitaire | 0 / 5 | 36+17 store screenshots, 41 skins, 7 FeatureMovies, 25 ad creatives, playable ad | Add 3 store shots (different levels) + a 6-skin collage; 1–2 ad creatives labelled "UA creative"; host the playable at `/playables/math/` (check it has no SDK keys) | Skins collage (`06_cardBack9_tableSkin31`, `20_cardBack29_tableSkin46`, …) |
| KidsProject (Walk Safe) | 0 / 11 | Walk Safe Play screenshots (7) | Add 4 store shots + Play link (5K+) | best current clip |
| The Last Outpost | 3 / 3 | iOS screenshots (12), Stfalcon trailer | Add iOS shots, link the trailer, credit Stfalcon | trailer |

### Mobile Games

| Project | On site | Best unused | Do |
|---|---|---|---|
| Grid Guardians | 0 / 10 | 36 Play screenshots (16:9), iOS shots, trailers `2BTCuRgxa6w`, `EJxewPHqpq8`; 3 local clips up to 278 s | Promote to Flagship; add 5–6 shots, trailer, store badges |
| UnboltMe! | 6 / 0 | 21 vertical JPGs (1080x1920), iOS shots | Swap in the 4–6 best stills; only real recording candidate (no video anywhere) |
| Ship Hunter | 0 / 5 | "Aircraft Hunter 3D" Play listing (UNCONFIRMED) | Confirm; else take poster frames from site clips |
| Gas Station Simulator | 7 / 0 | Play listing (UNCONFIRMED) | Confirm → link + store shots |
| Survival Raft | 0 / 1 | "Lost at Ocean" Play listing (UNCONFIRMED) | Confirm → store shots fill the gap |
| Tank Hunter, Pet Cafe, House Builder, Phunky Pharmacy, Desert Invasion | site only | — | Keep; compact tiles |

### Hyper-Casual & Puzzles, Early Work

| Project | Best unused | Do |
|---|---|---|
| Scale Master 3D, Road Builder, Crush and Create | Winaaagame-studio Play listings (UNCONFIRMED), 7 media each | Confirm → link |
| Jump-n-Slash | 4 local clips (1350x1080, ≤ 59 s); Play listing (UNCONFIRMED) | Add 1–2 clips |
| Global Game Jam | `movie_001.mp4` (1080x2160, 29 s) | Add as the first slide |
| EpicUkraine | 4 screenshots 1228x691 | Add a compact tile in Early Work |
| All others | — | Compact tiles from existing media |

## 5. Recording — only where nothing exists

Flagships need **no** recording: store media, trailers and local recordings cover them. Gaps elsewhere:

- **Frames from existing clips** fill every "clips but no images" gap at zero cost:
  `ffmpeg -ss 00:00:12 -i Videos/Pet/Pet1.mp4 -frames:v 1 -q:v 3 out.jpg`.
- **UnboltMe** is the one worthwhile capture (no video anywhere): APK on a phone + Android screen
  recorder (30 s), or the repo `F:\UnityProjects\nutbolts_tosale` in the Editor with Unity Recorder
  (Movie, 1080x1920, 30 fps, no audio), then the encode recipe from `CLAUDE.md`.
- Projects with 1–2 clips (Raft, Rainbow Race, Jelly Guns, Void Island) become compact tiles; one clip is
  enough there.

## 6. Style improvements

**References** (looked at 2026-12-21):

| Reference | What it does well |
|---|---|
| Countryballs' own Steam page | Media first (trailer + thumbnail strip, left); right column: key-art capsule, one-line pitch, proof rows (reviews, release date, developer, publisher), tags |
| Supercell — Brawl Stars page | Big key-art characters, one-line pitch, store badges next to it, one bold colour |
| App Store product page | Icon + title + subtitle + rating row, screenshots in device ratio |

**Current site** (desktop + phone, seen 2026-12-21): the hero is the name over a particles network, with
no game imagery; every project has the same weight (red glow border, red outline on every tile); on phones
each card is text-first (title, 3 chip rows, a paragraph before the first image); Featured uses gameplay
frames with ad captions.

**Proposals:**
1. **Hero (keeps the neon-red design and particles):** title "Lead Unity Developer", a proof row
   ("30+ games · 5+ years", plus store metrics once approved), two CTAs. No collage or video background.
2. **Flagship = Steam-style case study:** media column (trailer/hero clip + thumbnail strip) and an info
   column (app icon + title, pitch, proof rows: status, reviews/installs, developer → publisher, my role,
   team; official store badges; tags). On phones: media first, then text.
3. **Visible tier hierarchy:** big Flagship cards → 2-column Mobile cards (icon, 1 clip, 3 shots) → dense
   Hyper-casual grid (poster, title, genre chip; tap opens the modal) → Early Work collapsed.
4. **Keep the neon-red style** (owner decision): every change is done in it. Polish inside it: consistent
   glow strength and radius, more whitespace, stronger glow on Flagship cards so the tiers read differently.
5. **Typography:** one self-hosted display face for headings (e.g. Space Grotesk or Unbounded, 1–2 weights),
   system/Inter for body, lines ≤ ~70ch.
6. **Device frames** for portrait media (CSS phone frame), 16:9 frames for landscape: portrait captures read
   like store pages.
7. **Own key art for cards and Featured** (Tinyfront `LoadingScreen.png`, Math skins collage, own stills)
   instead of gameplay frames with ad text. Store key art only if publisher media is allowed later.
8. **Trailers via a click-to-play YouTube facade** — later, only if publisher trailers are allowed.
9. **Gallery rules:** English UI only, no debug/test overlays, one aspect ratio per gallery, 6–8 items,
   best first.

## 7. Execution plan

- **Phase 0 — your decisions:** done, see section 8.
- **Phase 1 — creatives, no layout change:** pick own material from the catalog → encode per `CLAUDE.md`
  → add to galleries in this order: Math Solitaire, Tinyfront (rename, new art only), Grid Guardians
  stills, Countryballs as one section (Zombie, v3.0, DLC 4K), KidsProject and Last Outpost frames; rename
  NWO. Store links and metrics once confirmed (section 8, point 3).
- **Phase 2 — style, all in the neon-red design:** hero text and proof row, Steam-style flagship cards, the
  single Countryballs section, tier hierarchy, device frames, fonts (pairs with the performance fixes in
  `portfolio-audit.md`: lazy posters, preview loops).
- **Phase 3 — optional:** a 60–90 s showreel from own clips, a local thumbnail viewer for the catalog.

## 8. Decisions (owner, 2026-12-21)

These override anything above that says otherwise.

1. **Tinyfront**: the Throne Siege section becomes Tinyfront: Battle Cards and shows the new art.
2. **All listed store pages are the owner's** (from memory): Math Solitaire (RexGround / Webmate),
   Throne Siege (Plushy Bug), Gas Station Simulator, Road Builder 3d, Scale Master 3D, Jump and Slash,
   Crush and Create, Aircraft Hunter 3D (Ship Hunter), Lost at Ocean (Survival Raft). The catalog notes say
   "owner-confirmed (from memory)"; double-check a listing before quoting its numbers.
3. **No publisher store media for now**: no Steam/App Store/Play screenshots, key art or trailers on the
   site. Use own recordings, own captures and frames from clips. The web rows stay in the catalog for later.
   Store *links* and metrics are not media; confirm them when Phase 1 starts.
4. **NWO = "NWO - Anarchy Collapsed"** on Steam.
5. **Grid Guardians stays in Mobile Games.**
6. **NWO `Recordings.rar`: not now.**

Added 2026-12-23:

7. **Tinyfront shows only the new design**: replace the old-art media; no before/after.
8. **Countryballs becomes one big section**: Steam, Mobile and the Secret Technologies DLC together.
9. **Keep the neon-red design**: all style changes stay in it; the hero keeps its look (no collage or video
   background).
10. **Not now:** a new EpicUkraine section, new clips for Jump-n-Slash and the Game Jam entry, an UnboltMe
    recording, hosting the Math Solitaire playable ad.

### What changes in Phase 1 because of these

| Project | Plan now |
|---|---|
| Tinyfront (ex Throne Siege) | Rename; replace all old-art media with new-art clips cut from `WinGameplayArena1/2`, `Movie_001/002/004` + a mockup strip; no before/after |
| Countryballs (one section: Steam + Mobile + DLC) | Own material only: Zombie and v3.0 clips, 7680x4320 stills, 4K DLC stills/GIFs/clips, best of the current Mobile media; no Steam trailer/key art |
| NWO | Rename to "NWO - Anarchy Collapsed"; keep current media |
| Math Solitaire | Unchanged (all own material) |
| Grid Guardians | Stills from the 3 local 1920x1080 clips + `Image Sequence_001`; stays in Mobile Games |
| KidsProject, Last Outpost | Frames from the site's own clips (no store screenshots) |
| UnboltMe, Jump-n-Slash, Game Jam, EpicUkraine | No new media for now (decision 10) |

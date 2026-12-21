# Audits — 2026-12-21

| Report | What it covers |
|---|---|
| [portfolio-audit.md](portfolio-audit.md) | he1ler.github.io: scorecard, 18 ranked findings, 3-phase improvement plan |
| [project-assets-local.md](project-assets-local.md) | Media for all 32 projects found on this PC vs what the site shows |
| [project-assets-web.md](project-assets-web.md) | Public store pages, trailers and metrics per project; GitHub profile |
| [creatives-plan.md](creatives-plan.md) | Per-project creative picks, recording needs, style proposals, execution plan, open questions |
| [creatives-catalog.csv](creatives-catalog.csv) | 1,038 creatives (site, local, Steam/App Store/Play/YouTube links) to choose from; open in Excel |
| [linkedin-audit.md](linkedin-audit.md) | LinkedIn profile fixes with headline/About drafts (live profile not read: sign-in wall) |

This folder is not served by GitHub Pages (Jekyll skips folders starting with `_`), but it is readable
on github.com once pushed.

## Top 10 actions across all three audits

1. **Show proof.** The site links to no store page. Add confirmed links + metrics: Countryballs Steam
   (79 % positive, 183 reviews) and DLC, Countryballs mobile (500K+ Play installs), Grid Guardians
   (Play + iOS + YouTube trailer), NWO Steam wishlist page. Word it "developed", not "published".
2. **Rewrite the hero**: "Lead Unity Developer", years, studios, one proof line, one primary CTA.
3. **Cut first-load weight**: lazy-load the 98 video posters; tile videos as short preview loops, full
   clips only in the modal (4.3 MB before scroll, ~47 MB after a quick scroll on a phone).
4. **Curate**: 6–8 flagship case studies + a compact "More games" grid instead of 32 equal sections.
5. **Fill media gaps from local files**: Math Solitaire (0 images on site; ~100 store/skin screenshots
   locally), Throne Siege (Figma mockups, stills, long win clips), Grid Guardians stills, Jump-n-Slash
   and Game Jam clips, a new EpicUkraine section (4 screenshots).
6. **Stop publishing `CLAUDE.md`** (served at he1ler.github.io/CLAUDE.md with local paths).
7. **SEO/sharing basics**: robots.txt, sitemap.xml, favicons, 404, JSON-LD Person, refreshed og-image.
8. **LinkedIn**: fix the URL spelling (`korolchuck` → `korolchuk`, then update site + CV links), pick
   Raccoons Games as the intro position, new headline/About, Featured with store links and clips.
9. **GitHub**: profile README, pin 2–3 repos with READMEs/GIFs (nothing pinned, 0 stars today).
10. ~~Confirm ownership of the "probable" listings~~ — confirmed by the owner 2026-12-21; see
    `creatives-plan.md` section 8 for all decisions (Tinyfront name, no publisher media for now).

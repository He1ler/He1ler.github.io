# LinkedIn audit — linkedin.com/in/denys-korolchuck-a58bb516b

Date: 2026-12-21.

**Limit:** the live profile could not be read: LinkedIn shows a sign-in wall to a logged-out browser, and
automated fetching was blocked. This audit is built from what the profile *should* say, i.e. the CV
(`cv.html`), the drafted headline/About (`E:\Portfolio\LinkedIn_About.txt`) and the portfolio. Items that
need a look at the live profile are in the checklist at the end. To finish it against the real profile,
sign in to LinkedIn in the Claude desktop browser pane and re-run this audit.

## Verdict

The material for a strong profile already exists (5+ years, Lead Unity Developer, 30+ games, Steam +
Google Play + App Store titles, monetization and AI tooling, university teaching). The main risks are
(1) the name is spelled differently in the profile URL than everywhere else, (2) the new full-time
teaching role (Aug 2026) sorts above the game-dev job and can make the profile read as "teacher", and
(3) the profile likely shows text where it could show games: LinkedIn lets you attach clips, store
links and the portfolio to every section.

## Findings, ranked

| # | Finding | Fix | Effort |
|---|---------|-----|--------|
| 1 | **Name mismatch in the URL.** Slug `denys-korolchuck-a58bb516b` (with **ck**, plus a random suffix); CV, portfolio and PDF say **Korolchuk**. Recruiters who type the name from the CV may not find the profile, and the auto-generated suffix looks unfinished. | Settings → *Edit public profile & URL* → custom URL `denys-korolchuk` (or `denys-korolchuk-unity` if taken). Also check the display name spelling. The old URL stops working: the same day update `index.html:150`, `cv.html:32` and regenerate `Denys-Korolchuk-CV.pdf`. | S |
| 2 | **Teaching role on top.** LinkedIn orders current roles by start date, so *Software Engineering Teacher (Aug 2026)* sits above *Lead Unity Developer (2024)* and may be shown in the intro card. | Edit intro → *Current position* → pick Raccoons Games. Lead the headline with Unity (see draft below). Keep the teaching role; describe it as a strength (mentoring, explaining architecture). | S |
| 3 | **Headline** (draft in `LinkedIn_About.txt`) wastes the first words on generic terms and has no proof. The headline is what shows in search results and comments. | Use the 220 characters for role, stack, proof: see draft below. | S |
| 4 | **About** draft is solid but the first ~2 lines (all that shows before *see more*) carry no numbers or titles. | Put proof in the first 2 lines: shipped titles, platforms, team lead. Draft below. | S |
| 5 | **No media proof** (likely). Each Experience entry and the Featured section can hold videos, images and links; the portfolio already has 68 clips and many screenshots. | Featured: portfolio, CV PDF, a Throne Siege or Countryballs clip post, the Steam page. Experience: 2–4 media items per job (store links, a gameplay clip). | M |
| 6 | **Projects section** probably empty or thin. | Add the 6 CV "Selected projects" with one line each, platform, link (store page or portfolio anchor like `he1ler.github.io/#throne-siege-rts-strategy`), associated with Raccoons Games / Winaaagame. | M |
| 7 | **Skills**: recruiters filter by them; only top 3 are pinned. | Pin *Unity*, *C#*, *Mobile Game Development*. Add the CV skills (Zenject, UniTask, DOTween, Addressables, Spine, URP, Shader Graph, Game Design, Monetization, Ad Mediation, Firebase, AppsFlyer, Android, iOS, Steamworks, Git, AI-assisted development). Link skills to the jobs where they were used. | S |
| 8 | **Social proof**: recommendations and endorsements. | Ask 2–3 people for a short recommendation (a producer/lead at Raccoons Games, a colleague from Winaaagame, a university colleague); suggest the angle (shipping, leading, teaching). | M |
| 9 | **Visuals**: photo and banner. | Photo: clear face, neutral background. Banner 1584×396: montage of 4–6 game screenshots + "Unity Developer · 30+ games · he1ler.github.io" — `og-image.jpg` and `Images/` already have the material. Keep text away from the left third (the photo covers it). | S |
| 10 | **Activity**: an empty activity feed reads as an inactive profile. | One post every 1–2 weeks: a 20–40 s gameplay clip with what you built, a short post on the Python level-balancing simulator, AI-assisted Unity workflow, the playable-ad build, a release/Unity 6 upgrade lesson. Clips are already encoded in `Videos/`. | ongoing |
| 11 | **Consistency** with CV/portfolio: dates, titles, company names, education (Lviv Polytechnic, Bachelor's 2019–2023, Master's 2023–2025). | Copy the wording from `cv.html` so every source says the same thing. | S |
| 12 | **Open to work / location.** | If job hunting: *Open to work* → recruiters only, titles "Unity Developer, Lead Unity Developer, Gameplay Programmer", remote. Location: Khmelnytskyi, Ukraine; mention "Remote" in About. | S |

## Drafts

**Headline** (≤ 220 chars):

> Lead Unity Developer @ Raccoons Games | C# · Mobile & Steam | Gameplay, UI, Monetization & Live-ops | 30+ games shipped & prototyped | AI-assisted production | CS teacher

**About** (first two lines carry the proof):

> Lead Unity developer with 5+ years shipping mobile and PC games. Developed Countryballs: Power
> Protocol (Steam, 79% positive; mobile, 500K+ Google Play installs), Grid Guardians, NWO, Math
> Solitaire and The Last Outpost; I lead teams of 4–10 from prototype to release.
>
> What I do
> • Gameplay, UI and meta systems in C# (Zenject, UniTask, DOTween, Spine, Addressables)
> • Monetization and live-ops: in-app purchases, ad mediation (LevelPlay, AppLovin MAX), Firebase Remote
>   Config, AppsFlyer/Adjust; built an HTML5 playable ad for AppLovin and Google Ads
> • Game and level design backed by data — a Python simulator tuned 300 puzzle levels
> • Releases: Android/iOS pipelines, Unity 6 upgrade, Android API 36 migration
> • AI tools in daily production: coding assistants, prototyping, Editor extensions
>
> I also teach software engineering at university, which keeps my architecture explanations sharp.
>
> Gameplay clips and 30+ projects: https://he1ler.github.io · CV: https://he1ler.github.io/cv.html
> Open to remote Unity / gameplay roles.

(Drop the last line if not job hunting. Metrics are from the store pages as seen 2026-12-21, see
`project-assets-web.md`; re-check before posting. The games were published by other companies, so say
"developed", not "published".)

**Proof to link** (confirmed in `project-assets-web.md`): Steam Countryballs (app 3780060) and its DLC,
NWO wishlist page (app 3275610), Countryballs mobile on Google Play / App Store, Grid Guardians on
Google Play / App Store and its YouTube trailer. These go into Featured and into each Experience entry's
media.

**Experience — Lead Unity Developer, Raccoons Games (2024 – present)**: reuse the five CV bullets
verbatim, add media: Throne Siege / Countryballs store pages, one gameplay clip, the playable ad.

**Experience — Unity Developer, Winaaagame (2021 – 2023)**: CV bullets + 2–3 portfolio clips of the
hyper-casual titles (Ship Hunter, Tank Hunter, Desert Invasion).

## Check on the live profile

- [ ] Display name spelling; custom URL set (finding 1)
- [ ] Which position the intro card shows (finding 2)
- [ ] Current headline and About vs the drafts above
- [ ] Featured section exists; Experience entries have media
- [ ] Projects, Skills (top 3 pinned), Recommendations count, Endorsements
- [ ] Photo, banner, Open-to-work setting, contact info (portfolio, GitHub, Steam)
- [ ] Last post date / activity
- [ ] Education and dates match the CV

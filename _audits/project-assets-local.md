# Local media inventory vs. portfolio site (read-only audit, 2026-12-21)

Scope: F:\UnityProjects, E:\WORK\MyOldProjects (+SelfDevelopment, loose folders), C:\Users\danis\{Videos,Pictures,Desktop,Downloads,Documents}, F:\Builds, F:\Mega, E:\My, E:\universityOld.
Method: filesystem walk skipping Library/Temp/obj/.git/Packages/Logs/Builds and third-party asset packs; ffprobe for resolution/duration (ImageMagick not installed).
"On site" = files in Images/<Folder> (jpg) and mp4 clips in Videos/<Folder> (each clip has a jpg poster). "_originals" = E:\Portfolio\PortfolioRep\_originals (87 files, mostly Countryballs, Kids, NWO, Math (5 videos), Throne Siege, TowerDefence).
Key finding: no repo has dedicated store assets (icon / feature graphic / store screenshots folders) except Math Solitaire; old hyper-casual repos hold only an APK. All the good material sits in `Recordings\` folders of 9 repos.
Short paths: `UP` = F:\UnityProjects, `OLD` = E:\WORK\MyOldProjects.

## Summary table

| # | Project | Repo found | On site (img/vid) | Best local material NOT yet on site | Verdict |
|---|---|---|---|---|---|
| 1 | Throne Siege | UP\nkn-tactics-cards | 7 / 13 | Recordings: 2 long gameplay wins (343 s, 276 s), 70+ "Fixes" clips, 12 art/FX PNGs; 17 Figma UI mockups (1084x2340); PSD unit reskins; art-direction before/after JPG; WebGL build (Web\) | Could improve (images) |
| 2 | Math Solitaire | UP\MathSolitaire | 0 / 5 | 36 store screenshots (1440x2560), 41 skin screenshots (1290x2796), 20+5 ad creatives (1080x1920/1080x1350/1080x1080/1920x1080), 7 FeatureMovies + GameMovies, playable-ad build | Missing images - quick win |
| 3 | Countryballs Mobile | UP\country-balls-mobile | 9 / 2 | 6 mp4 (2778x1284), 7 shop PNG, 9 port JPG (most already in _originals) ; APK in F:\Builds | Enough |
| 4 | Countryballs Steam (+DLC) | UP\country-balls | 21+4 / 8+2 | Recordings: 15 clips v2.0 (795 MB), 5 v3.0, 15 Zombie, 3 DLC mp4 + 4 DLC gif | Enough (could add Zombie/v3.0 clips) |
| 5 | NWO | UP\world-strategy-game | 13 / 7 | Recordings.rar 3 GB (unpacked content unknown), Builder.exe | Enough |
| 6 | Grid Guardians | UP\TowerDefence (+OLD copy) | 0 / 10 | 3 long clips (up to 278 s, 1920x1080), 1 PNG; APK | Could improve (no images on site) |
| 7 | The Last Outpost | UP\last-outpost-unity (+OLD) | 3 / 3 | nothing presentable (136 in-game sprites only) | Could improve (needs new capture) |
| 8 | UnboltMe! | UP\nutbolts_tosale (+unboltmeapp, wood-nuts, st-wood-and-screw) | 6 / 0 | 21 JPG frames 1080x1920 (Recordings), UnboltMe!.apk (66 MB) | Could improve |
| 9 | KidsProject | UP\kids-project | 0 / 11 | none locally (site clips from _originals) | Could improve (no images) |
| 10 | Gas Station Simulator | OLD\GasStation | 7 / 0 | APK only | Enough (images), no video |
| 11 | Pet Cafe Shop | OLD\PetCoffeeCafe | 0 / 4 | APK only | Could improve (no images) |
| 12 | Phunky Pharmacy | OLD\phunky-pharmacy | 11 / 0 | APK only | Enough |
| 13 | House Builder 3D | OLD\house-builder | 7 / 0 | APK only | Enough |
| 14 | Ship Hunter | OLD\ShipHunter | 0 / 5 | APK only (144 MB) | Could improve (no images) |
| 15 | Tank Hunter | OLD\TankHunter | 0 / 5 | APK only (158 MB) | Could improve (no images) |
| 16 | Desert Invasion | OLD\desert-invasion | 0 / 3 | APK only | Could improve |
| 17 | Survival Raft | OLD\survival-raft | 0 / 1 | APK only | Weak - 1 clip only |
| 18 | Road Builder | OLD\RoadBuilder | 0 / 3 | APK only | Could improve |
| 19 | Rainbow Race | OLD\RainbowRace_v2 | 0 / 1 | APK only | Weak - 1 clip only |
| 20 | Synchro | OLD\Synchro | 0 / 3 | APK only | Could improve |
| 21 | Scale Master 3D | OLD\scale-master | 7 / 0 | APK only | Enough |
| 22 | Jelly Guns | OLD\JellyGuns | 0 / 2 | APK only | Weak |
| 23 | Jump-n-Slash | OLD\Jump-n-Slash | 8 / 0 | 4 gameplay clips (13-41 MB, 1350x1080, up to 59 s) | Could improve - add video |
| 24 | Idle Clicker: Ball Blast | OLD\LotoDestroy | 0 / 4 | APK only | Could improve (no images) |
| 25 | Color Puzzle (Cocktails) | OLD\Cocktailv2 | 0 / 4 | APK only | Could improve (no images) |
| 26 | Block & Blocks | OLD\BuildingProject | 9 (Builder) / 0 | APK only | Enough |
| 27 | Crush and Create | OLD\"Crush and Create" | 10 / 0 | APK only | Enough |
| 28 | Train 3D | OLD\Tram | 6 / 0 | APK only | Enough |
| 29 | Void Island | OLD\floating-islands-main | 0 / 2 | APK only (96 MB) | Weak |
| 30 | Global Game Jam entry | OLD\global-game-jam | 5 / 0 | 1 gameplay clip movie_001.mp4 (1080x2160, 29 s, 31 MB) + Wolf.apk | Could improve - add video |
| 31 | EpicUkraine | OLD\"Space Invaders" | 0 / 0 | 4 screenshots 1228x691 (3 MB) in Recordings | Missing - 4 shots available |
| 32 | Fall of Winnterwall | OLD\game1 | 8 (First, assumed) / 0 | design deck "MyGame\План на гру.pptx" (6.5 MB); no screenshots/video | Weak |

## Per-project detail (notable material only)

### 1. Throne Siege (UP\nkn-tactics-cards)
| File / folder | Type | Size | Res / duration | Use |
|---|---|---|---|---|
| Recordings\WinGameplayArena1.mp4 / Arena2.mp4 | gameplay | 340 / 273 MB | 1080x1920, 343 s / 276 s | full-match trailer source |
| Recordings\Movie_001,002,004,005.mp4 | gameplay | 22-40 MB | 1080x1920, 20-57 s | short hero clips (not in _originals) |
| Recordings\FixesMovie_001-076.mp4, FxMovie_*.mp4, MusicMovie_*.mp4 | dev captures | 2-154 MB each | mostly 1080x1920 | mine for VFX / feature clips; mostly dev noise |
| Recordings\Image Sequence_00x, ArtImage Sequence_0xx_0000.png | stills | 0.5-3 MB | 1080x1920 / 504x896 | screenshots (12 PNGs) |
| Assets\figmAI\Mockups\*.png (17) | Figma UI mockups | 0.1-2.8 MB | 1084x2340 | UI/UX case-study images |
| Docs\ArtDirection\TAC-1576\arena3_attack_old_vs_new.jpg | before/after | - | 1980x2112 | reskin story |
| Assets\_Project\Art\characters_reskin\**\*.psd | key/concept art | 4-9 MB each | - | unit art showcase |
| Docs\ArtDirection\military-style-pitch.html, Web\Build | pitch page, WebGL build | - | - | playable demo link candidate |
Why: site has only 7 images; screenshots + mockups give a stronger Featured card. (Enemy .mov animations under Assets\_Project\Art are source assets, 19-77 MB each.)

### 2. Math Solitaire (UP\MathSolitaire\Recordings) - biggest gap (0 images on site)
| Folder | Content | Notes |
|---|---|---|
| Screens\ | 36 PNG "StoreImage" frames, 1440x2560 (77 MB) + 4 CreativesMovie mp4 | ready store screenshots |
| New folder\ | 17 PNG 1080x1920 + 5 mp4 CreativesMovie_x1080X1920 | ad creatives |
| SkinScreenshots\ | 41 PNG 1290x2796 (136 MB) | card back / table skin gallery |
| Creatives\ | 20 mp4 in 1080x1080 / 1080x1350 / 1080x1920 / 1920x1080, ~100 s | ad creatives, trailer cuts |
| root | FeatureMovie_001-007 (1080x1920, up to 108 s, 91 MB), GameMovie_001-004 (up to 43 s) | feature/gameplay clips |
| Playable\dist | playable-ad HTML build | interactive demo candidate |
APKs: F:\Builds\MathSolitairv.1.1.11.apk. Only 5 videos of this are in _originals.

### 3/4. Countryballs
- Mobile (Recordings): Movie_001-006.mp4 (2778x1284, ~17 s), 7 Shop PNG 2778x1284, 9 Port JPG 1920x1080; 10 of 22 already in _originals. APK F:\Builds\CountryBallsMobilev.0.2.6.apk. Desktop\Work\CBAch: 8 Figma achievement exports (Group 21313373xx.png ~50 KB).
- Steam (country-balls\Recordings): VideosV.2.0 15 clips (e.g. 2560x1600, 795 MB), VideosV.3.0 (UniqueLeaderVideoMovie_075 1920x1080 53 s), Zombie 15 clips (1920x1080), DLC: DlcMovie_019 (109 s), 4 GIFs, 8 JPG. Only 4 of 52 in _originals.

### 5. NWO
UP\world-strategy-game\Recordings\Recordings.rar (2.9 GB, not opened). Builder.exe (11 MB). Site already has 13 images + 7 clips.

### 6. Grid Guardians
UP\TowerDefence\Recordings\Movie_001/003/004.mp4 (43 / 159 / 276 MB, 1920x1080, up to 278 s) + Image Sequence_001 PNG; 3 already in _originals. 0 images on site: extract 6-8 stills.

### 8. UnboltMe!
UP\nutbolts_tosale\Recordings: 21 JPG 1080x1920 (15 MB); UnboltMe!.apk 66 MB. Siblings (wood-nuts, st-wood-and-screw) only have APKs/clips of sibling games.

### 23. Jump-n-Slash / 30. GGJ / 31. EpicUkraine
- OLD\Jump-n-Slash\Recordings movie_026 (13 MB), 039 (24 MB), 045 (41 MB, 1350x1080, 59 s), 046 (1 MB).
- OLD\global-game-jam\Recordings\movie_001.mp4 1080x2160, 29 s.
- OLD\Space Invaders\Recordings: 4 PNG 1228x691.

## Gaps & quick wins
1. **Math Solitaire**: 0 images on site, ~100 store/skin screenshots locally. Highest-value, zero-effort add (pick 6-8 from Recordings\Screens and SkinScreenshots).
2. **Throne Siege**: add 3-4 Figma mockups, 3-4 gameplay stills, and the 2 long win clips (343 s / 276 s) cut into hero clips; unit reskin PSD/before-after for a "art direction" shot.
3. **Videos with no images on site** (clips exist, no screenshots): Grid Guardians (local PNG + stills from 278 s clip), KidsProject, Pet Cafe, Ship/Tank Hunter, Desert Invasion, Raft, Road Builder, Rainbow Race, Synchro, Jelly Guns, Ball Blast, Cocktails, Void Island - no local images; grab frames from the site's own clips or capture screenshots from the APKs/projects.
4. **Images with no video on site** and local clips available: Jump-n-Slash (4 clips), Global Game Jam (1 clip). Others (Gas Station, Phunky, House Builder, Scale Master, Crush and Create, Train 3D, UnboltMe, Block & Blocks) have no local video; only APKs.
5. **Nothing anywhere**: Last Outpost (no recordings), KidsProject locally (clips only via _originals), Winnterwall (only a pptx deck + 4 RPG icon packs from vendors), most old hyper-casual repos (APK only).
6. **EpicUkraine**: site has none; 4 local PNGs (1228x691) are enough to add a section.
7. **Source repos not on this PC**: none missing - all 32 briefs' repos found (UP or OLD). Duplicates exist: TowerDefence, last-outpost-unity, unboltmeapp/wood-nuts/kids-project in both UP and OLD (identical counts); kids-project also duplicated as UP\EORE-game-WalkSafe.
8. No presentable assets in Downloads/Pictures/Videos\Captures/Screenshots (empty) or F:\Mega, E:\universityOld. Personal only: E:\Portfolio\etc (photos/avatars), Desktop\Wallpaper.
9. Studio projects not in the 32 but with APKs in F:\Builds: Cooking.apk, RubberSort, WordsSolitaire, SoulsStone, TacticCardsTest (not in scope).
10. Caveat: the E:\...\Images\First (8 files) folder is assumed to be Winnterwall/"first prototype"; images are counted by folder, not matched to project by content. Builds listed by existence only, not opened. NWO Recordings.rar not extracted.

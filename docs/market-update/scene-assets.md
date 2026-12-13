# Audience application scene assets

## College application scenes

The rooms and people are generated photographic illustrations, not completed college installations. Both display applications are labeled accordingly on the page. The facility visit depicts a guide, prospective athletes, and a parent walking through an athletics hallway, noticing general program work among trophies, plaques, and team photographs.

### Source and export record

Method: built-in `image_gen`. The original prompt set, generated paths, and method record are saved in `D:/Repos/kproductions/Website Assets/College Applications/generation-record-v1.json`. The selected hallway revision and exact prompt are recorded in `D:/Repos/kproductions/Website Assets/College Applications/generation-record-v2.json`.

Production masters, copied without overwriting the generator’s originals:

- `D:/Repos/kproductions/Website Assets/College Applications/banquet-scene-v1.png`
- `D:/Repos/kproductions/Website Assets/College Applications/facility-scene-v2.png` (selected hallway composition)
- `D:/Repos/kproductions/Website Assets/College Applications/facility-scene-v1.png` (retained earlier version)

Selected originals are 1672×941 pixels. WebP exports preserve the room composition at 1600×900 and 800×450:

| Scene | Large export | Small export | Combined size |
| --- | --- | --- | --- |
| Banquet | `/media/college-banquet-room.webp` · 110,268 bytes | `/media/college-banquet-room-small.webp` · 42,704 bytes | 152,972 bytes |
| Facility visit | `/media/college-facility-visit.webp` · 205,050 bytes | `/media/college-facility-visit-small.webp` · 75,916 bytes | 280,966 bytes |

### Prompt set

The common prompt requested a candid, cinematic 16:9 college environment with fictional adults, warm cream light, muted forest/charcoal surroundings, no named institution, and no readable branding or marketing text. It specified a front-facing empty widescreen and portrait frame, with unobstructed surfaces for the actual work.

The banquet prompt specified college-age women soccer athletes and a coach sharing an end-of-season screening, mostly seen from behind or in profile. The selected facility prompt requested a group in mid-stride on a hallway tour, with trophy cases, plaques, and team history providing the setting for the film and poster. All people are fictional adults; no named institution or installation is represented. Exact full prompts are in the generation records above.

### Preserve the actual work

The banquet frames display the supplied `Blimp Team Break.png` as `/media/mansfield-team-break.webp` alongside `/media/mansfield-poster-small.webp`. The hallway exports bake `Starters Break.png` and the same Mansfield poster into the illustration. On the College Athletics page, each caption links to the Season Story sample and poster detail through the shared viewers, with direct destinations when JavaScript is disabled.

The banquet display positions are in `src/data/program-scenes.ts`, with a centered 4:3 crop on the dedicated college page. The hallway keeps its full 16:9 composition. Its responsive WebP exports were captured at 1600×900 using the projection helper and the original frame coordinates in repository revision `eaa521a`, then exported at 1600 and 800 pixels wide. This keeps the perspective transforms in the export step.

To change a room, retain the existing portfolio assets and update its display coordinates after inspecting the replacement. Keep source masters and prompts with the production project. Export only the optimized room derivatives into `public/media/`.

The homepage slideshow retains both full 16:9 scenes at every width. This keeps the two panels the same size and preserves the walking group on phones. The dedicated college page continues to use the closer 4:3 mobile banquet crop.

## Club application scenes

These are illustrative club settings. The home-viewing screen shows the supplied Mansfield Girls Soccer `parent and child hug.png`, exported as `/media/mansfield-family-hug.webp`. The phone shows Emma’s Spotlight Story interview from `Emma Spotlight Laugh.png`, exported as `/media/mansfield-emma-interview.webp`. The photos and portfolio stills remain separate so the image placements can be adjusted in `src/data/program-scenes.ts`. Both scenes keep the full 16:9 frame at phone and desktop widths.

Method is built-in ImageGen. The selected 1672×941 backgrounds are exported to 1600×900 and 800×450 WebP files in `public/media/`.

| Scene | Large export | Small export |
| --- | --- | --- |
| Families watching at home | `club-families-at-home.webp` | `club-families-at-home-small.webp` |
| Phone-first discovery | `club-families-discovery.webp` | `club-families-discovery-small.webp` |

### Club scene prompts

**For YOUR families**

Use case: photorealistic-natural. Asset: landscape 16:9 website photo for an illustrative youth sports club scene. A parent and teenage soccer player in an unbranded green team warm-up sit together at home, seen from slightly behind on the left foreground, watching a season film on a large wall-mounted television. Candid relaxed interaction, warm lamp light, modest lived-in living room, cinematic but understated true-to-life editorial photography, dark olive and warm wood tones. The camera is square-on to the back wall, with a completely blank flat black 16:9 television screen facing the camera, toward the center-right of the frame, large enough to occupy roughly 45 percent of frame width, with its four edges fully visible for our web developer to place a real film still later. Put the people mainly to the left and in lower foreground and don't obscure the screen. Keep the action and screen safely inside the central 84 percent of the image. No visible branding, no text, no glossy luxury decor, and no extra floating UI. Landscape photo, crisp readable TV bezel, muted warmth.

**For FUTURE families**

Use case: photorealistic-natural. Asset: landscape 16:9 website photo for an illustrative youth soccer club discovery scene. Outdoors at a neighborhood soccer field before a tryout, candid shoulder-level close view from behind a parent looking at an upright smartphone in the foreground near center-right. The other half of the composition shows a real grass field, a goal and distant unbranded teen soccer players warming up softly out of focus, natural late afternoon light, understated editorial photography with muted natural greens. The parent holds the phone vertically, roughly square-on to the camera in focus, easy to see as the central discovery device. Screen shows a restrained non-branded sports website with a crisp wide rectangular completely blank charcoal hero-image area in its upper part for our developer to place a real soccer film still, with a few minimal light gray UI lines below. No legible text or fabricated logos, no social app trademarks, no watermarks. Make the phone large, about half the frame height, full bezel visible. Keep the phone and important field details inside the central 84 percent of the image. Photorealistic, human, believable hands.

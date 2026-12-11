# College application scene assets

The rooms and people are generated photographic illustrations, not completed college installations. Both display applications are labeled accordingly on the page. The facility visit depicts a guide, prospective athletes, and a parent walking through an athletics hallway, noticing general program work among trophies, plaques, and team photographs.

## Source and export record

Method: built-in `image_gen`. The original prompt set, generated paths, and method record are saved in `D:/Repos/kproductions/Website Assets/College Applications/generation-record-v1.json`. The selected hallway revision and exact prompt are recorded in `D:/Repos/kproductions/Website Assets/College Applications/generation-record-v2.json`.

Production masters, copied without overwriting the generator’s originals:

- `D:/Repos/kproductions/Website Assets/College Applications/banquet-scene-v1.png`
- `D:/Repos/kproductions/Website Assets/College Applications/facility-scene-v2.png` (selected hallway composition)
- `D:/Repos/kproductions/Website Assets/College Applications/facility-scene-v1.png` (retained earlier version)

Selected originals are 1672×941 pixels. WebP exports preserve the room composition at 1600×900 and 800×450:

| Scene | Large export | Small export | Combined size |
| --- | --- | --- | --- |
| Banquet | `/media/college-banquet-room.webp` · 110,268 bytes | `/media/college-banquet-room-small.webp` · 42,704 bytes | 152,972 bytes |
| Facility visit | `/media/college-facility-visit.webp` · 198,362 bytes | `/media/college-facility-visit-small.webp` · 67,856 bytes | 266,218 bytes |

## Prompt set

The common prompt requested a candid, cinematic 16:9 college environment with fictional adults, warm cream light, muted forest/charcoal surroundings, no named institution, and no readable branding or marketing text. It specified a front-facing empty widescreen and portrait frame, with unobstructed surfaces for the actual work.

The banquet prompt specified college-age women soccer athletes and a coach sharing an end-of-season screening, mostly seen from behind or in profile. The selected facility prompt requested a group in mid-stride on a hallway tour, with trophy cases, plaques, and team history providing the setting for the film and poster. All people are fictional adults; no named institution or installation is represented. Exact full prompts are in the generation records above.

## Preserve the actual work

Generated artwork is not substituted for the portfolio. `ProgramScene.astro` renders the unchanged `/media/tonight-we-fight.webp` and `/media/mansfield-poster-small.webp` inside the generated room’s display frames. Each caption links to the actual season film and poster detail through the shared viewers, with direct media destinations when JavaScript is disabled.

Display positions are in `src/data/program-scenes.ts`. The banquet uses normalized rectangular coordinates and a centered 4:3 mobile crop. The hallway retains its full 16:9 composition on mobile so the walking group and surrounding program history remain visible. Its display corners are source-pixel quadrilaterals; `src/lib/projective-surface.ts` maps the unchanged artwork into those angled frames inside a responsive SVG viewBox. This needs no client-side JavaScript. Do not crop or regenerate the actual poster to match the room.

To change a room, retain the existing portfolio assets and update its display coordinates after inspecting the replacement. Keep source masters and prompts with the production project. Export only the optimized room derivatives into `public/media/`.

The homepage slideshow retains both full 16:9 scenes at every width. This keeps the two panels the same size and preserves the walking group on phones. The dedicated college page continues to use the closer 4:3 mobile banquet crop.

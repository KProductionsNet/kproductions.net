# Design guide

## Club and college update

The approved Phase 1 market update keeps this visual system. Its homepage section 2 is exclusively club sports, followed by the college visual in section 3; it does not use a generic audience introduction plus a duplicate college card. The local homepage now implements this order in `HomePrograms.astro`, with `home-programs.css` extending the audience styles. See the [implementation handoff](market-update/README.md) for phase status.

The critical distinction in the college labels and controls is **YOUR** versus **FUTURE**. Use accent color, uppercase, and stronger weight with a modest size increase (currently 1.25rem versus .95rem, scaled together on phones); keep the phrase cohesive. Both choices remain visible, with a border and underline marking the selected scene. Native buttons support Tab, Enter/Space, arrows, Home, and End.

The homepage college slideshow rotates every seven seconds while the stage is visible and idle. Manual scene selection pauses it until Play is chosen. Play resumes rotation with focus still on the button. Pointer hover over the scene, focus elsewhere in the section, an open media viewer, offscreen state, and background-tab state pause it. Reduced motion keeps manual choices. Both scenes remain in the sizing grid to prevent layout jumps. The inactive scene is hidden and inert. Without JavaScript, both scenes appear in reading order with the controls hidden.

The six-card homepage preview follows the hero, before the testimonials and audience sections. Keep the existing hero headline. Each card pairs a two-part headline with a short description, portfolio proof, and the current starting price where applicable. The preview reuses approved production stills. Keep the full tagline in the markup and reserve its space during the reveal. Manual controls and horizontal swipe change cards. Reduced motion shows the full copy immediately, and the six cards appear in reading order with scripts disabled.

One shared timer drives the hero cards, testimonials, and college slideshow. Focus or hover in a visible carousel takes precedence over an idle carousel. Otherwise, the first visible carousel in page order has priority. An open media viewer or a background tab pauses all three. The highlights use an eight-second interval with a two-beat fade. Keep manual navigation available while rotation is paused.

The room scenes are labeled illustrative applications. The banquet positions the film and poster in the photograph with CSS. The hallway WebP includes both pieces within the image, so it works without browser-composited overlays. Keep both pieces visible in mobile crops. Refer to the [asset record](market-update/scene-assets.md) before changing them.

Keep the applications visually distinct: a shared banquet screening for current athletes, and a group walking through an athletics hallway for future athletes. The latter places the film and poster among trophies, plaques, and team history. Both captions offer film playback and poster detail. The college Season Films offer also includes a playable sample; do not require a visitor to reach the later portfolio section to see the prime product. Lead with the work and keep its origin in secondary credits.

For Phase 5, the Mansfield story leads into its films with three compact facts: the brief, work, and event use. Preserve the actual response films and original testimonials as the proof. A short bridge after the existing film/poster examples links to the club and college applications. Avoid claims of measured recruiting or retention results.

The Selected Work sections on Clubs and College Athletics identify their samples as high school work and link to the Mansfield premiere in context. Credit club or college work by organization when it is available to feature. Keep the college application scenes labeled as illustrations. The homepage’s high school invitation belongs with the Mansfield premiere. It pairs a playable Senior Tribute sample with catalog and inquiry links while Clubs and College Athletics remain the primary audience paths.

The homepage and premiere use the compact studio overview before the shared inquiry. Production planning details and optional inquiry prompts use native disclosures to keep the reading path concise. Keep the inquiry action visible before any optional prompts, make a brief idea sufficient to start, and retain the private-athlete-information guidance.

Keep pricing after the audience paths and before the homepage samples. On the audience pages, use three package cards with Founding Pilot emphasized, followed by a menu of applicable offers and the comparison table. Show one price and its coverage or material requirement together. Keep the menu readable at phone widths, preserve the approved college compliance paragraph, and use category comparisons without competitor names or prices.

Shared navigation now offers Clubs and College Athletics before Films, Posters, and Premieres. Below 950px, use the native Menu disclosure rather than compressing six links into a narrow header. Keep all destinations reachable without JavaScript; Escape closes the disclosure and restores focus when JavaScript is available.

## Lead with the work

The approved direction is **The Quiet Build**. Open with one emotional frame, give it room to hold, and let the visitor choose when to watch. The homepage moves from the hero through the differentiator cards, testimonials, Club Sports, College Athletics, Team Films, Spotlights, the full-height poster, the premiere story, and the inquiry. Keep the path from a real example to the corresponding commission easy to follow.

Write for coaches, club directors, booster groups, and families. Use concrete descriptions of the work and what the team experiences. The studio signature is **Glories. Stories. In Motion**. The hero pitch is **“We know they’re heroes, so let’s make their movie.”** Use **“Every season has heroes. Every hero needs a movie. Every movie needs a poster.”** where it introduces the poster.

## Use the existing visual system

[The site stylesheet](../src/styles/site.css) is the source of truth. Extend the shared tokens and patterns when a new page needs them.

| Role | Current treatment |
| --- | --- |
| Canvas and panels | `--ink` `#111210` and `--panel` `#191c17` |
| Copy and secondary text | `--paper` `#f4efe4` and `--muted` `#bcbcb0` |
| Accent and separators | `--accent` `#d8eb9d` for emphasis and primary actions. `--line` `#383b31` for dividers and borders. |
| Type | Aptos, Segoe UI, Arial, then sans-serif. Use Georgia italic for a deliberate phrase in a display heading and monospace for short labels and credits. |
| Layout | Reuse `.shell` for the 1220px maximum content width and fluid margins. Use `.section` for the shared vertical spacing. |
| Actions | Use the solid accent button for the main action, outline for its companion, and text links for related work. Preserve focus visibility and make labels describe the destination or action. |

Use the [light lockup](../public/media/logo-light.svg) on dark backgrounds and the [dark lockup](../public/media/logo-dark.svg) where a light surface calls for it. The [favicon](../public/media/favicon.svg) is the silhouette. Preserve proportions and leave breathing room around the logo and the studio signature. If the Illustrator master changes, regenerate all three web derivatives and inspect them at small sizes.

## Compose around the media

- **Hero.** Use one strong subject and intentional negative space. Put the headline over the darker side on desktop. On narrow screens, use the dedicated crop and let the copy sit below the image. Check the contrast against the actual still.
- **Team Films.** Feature Season Story, Senior Tribute, and Season End on the homepage. Mark Senior Tribute as a high school offering. Each teaser identifies the product, opens its lead example, and links to its catalog section. The hero’s Watch the Films button opens the complete YouTube playlist in a new tab. Use the catalog for the complete range.
- **Film catalog.** The `/films/` page uses product jump links and scrollable product sections. Group Season Story, Heroes’ Opening, Season End, and Senior Tribute under Celebrating the season. Group Scoreboard Intimidation and Pregame Hype under Building game-day energy. Give each product a short pitch, one prominent example. Additional-example layouts are retained but currently disabled. Keep product and film titles visible so the Season End film named Spotlight is clearly identified.
- **Spotlights.** Give Spotlight and Spotlight Story their own homepage section and catalog group. Both formats can feature athletes or coaches. The homepage curates one lead per format: Sarah Jones and Aaron, with direct links to the full collections. The catalog retains Sarah and Hailey under Spotlight, and Kalissa, Haley, Emma, and Aaron under Spotlight Story, with their artwork, role labels, aspect ratios, and shared player. Neither current format needs a production label.
- **Posters.** Preserve the whole portrait composition, including credits and title treatment. Place the visible Enlarge poster link below the image so the artwork stays readable. Keep the image and link in one viewer trigger, and use the detail export for zoom.
- **Premieres.** Tell the story in the order the room experienced it. Use authentic setup, screening, and reaction media with short captions. For the Mansfield story, present Road to the Banquet and Senior Tribute Reactions as two playable film chapters, moving from preparation to audience response. Describe the November 17 event in the past tense.

Keep media lightweight with optimized WebP stills, explicit dimensions, and lazy loading below the fold. Keep the opening still eager and avoid a third-party player request until a visitor chooses to watch. Use motion for feedback or transitions, and honor reduced-motion preferences. Keep the navigation and media fallback links usable with JavaScript disabled.

Use the shared film preview and link for all products. Default to the embedded viewer, with a per-example `playback: 'youtube'` option to open YouTube in a new tab when needed. Archived examples retain that option for future review. Preserve portrait framing for embedded Pregame Hype. The viewer identifies the product, film, supplied year, and credits. Use compact display titles and keep the full YouTube descriptions in the source manifest.

Review at phone, tablet, and desktop widths. The current layout changes at 680px and 860px. Check long titles, image crops, visible keyboard focus, readable text, and the media viewer’s close and focus behavior.

## Testimonials

Place the homepage quote strip immediately after the splash, before the club invitation. Keep the opening headline and film action dominant. Use a short curated rotation of five quotes at four-second intervals, with a 750ms CSS crossfade between outgoing and incoming quotes. Preserve space for the longest quote so the page does not jump. Do not add sound, star ratings, or dramatic impact effects.

Provide previous and next controls; the strip autoplays without a play/pause button. Pause while hovered or keyboard-focused, offscreen, or in a background tab. Manual navigation resets the four-second interval, which resumes after hover and focus leave. Reduced motion disables autoplay and removes the animation; visitors can still browse. Without JavaScript, show the first quote and the link to the static collection. Automatic changes should not be announced to screen readers.

The Mansfield story holds the fuller static selection after its film chapters, with additional voices inside a native expandable section. Keep historical years visible and avoid implying every quote describes the 2026 event.

## Original-music portfolio selection — November 22, 2026

Feature Tonight We Fight (2025) as the Season Story lead on the homepage and Films catalog, with the supplied high-five still. Born for This and Unstoppable are archived data, excluded from the active Season Story examples. Hide additional film examples at build time using showAdditionalExamples; preserve the layouts and older data for a future rights review. In the catalog, Spotlight and Spotlight Story explicitly override this default to display their current additional examples (Hailey Nieratko for Spotlight; Haley, Emma, and Aaron for Spotlight Story); the homepage now curates one lead per format. Older team-film sections remain hidden.

Describe the scoreboard example as Mansfield Game-Day Opener. Its music and the Heroes’ Opening stinger are third-party music; do not imply they are original compositions. On the premiere page, present the 2025 film as related Mansfield work alongside the 2026 poster, rather than as the 2026 screening program.

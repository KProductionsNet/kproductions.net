# Design guide

## Club and college update

The approved Phase 1 market update keeps this visual system. Its homepage section 2 is exclusively club sports, followed by the college visual in section 3; it does not use a generic audience introduction plus a duplicate college card. The local homepage now implements this order in `HomePrograms.astro`, with `home-programs.css` extending the audience styles. See the [implementation handoff](market-update/README.md) for phase status.

Make “For YOUR athletes” and “For FUTURE athletes” the homepage card headings. Use a subdued green backing and accent edge, with uppercase and stronger weight on **YOUR** and **FUTURE**. Use two dashes below the cards, with descriptive accessible names and a brighter, thicker dash marking the selected scene. Native buttons support Tab, Enter/Space, arrows, Home, and End.

The homepage club and college slideshows rotate every seven seconds while their stages are visible and idle. Both scenes in each slideshow remain in the sizing grid to prevent layout jumps. The inactive scene is hidden and inert. Without JavaScript, the scenes appear in reading order with the controls hidden.

The six-card homepage preview follows the hero, before the testimonials and audience sections. Keep the existing hero headline. Each card pairs a two-part headline with a short description, portfolio proof, and the current starting price where applicable. The preview reuses approved production stills. Keep the full tagline in the markup and reserve its space during the reveal. Manual controls and horizontal swipe change cards. Reduced motion shows the full copy immediately, and the six cards appear in reading order with scripts disabled.

One shared timer drives the highlights, testimonials, and both audience slideshows. Hovering the stage or focusing a visible carousel stops automatic changes while someone is using it. Otherwise, the first eligible visible carousel in page order has priority. An open media viewer, reduced motion, or a background tab pauses rotation. The highlights use a nine-second interval with a two-beat tagline reveal. Choosing a slide or opening its media switches that carousel to manual navigation until the page reloads.

Give each interactive carousel the full available width of the section’s content shell. Center the square-ended dashes below the stage. At viewport widths of 1024px or more, place the chevrons just outside the stage edges and center them vertically. Below 1024px, flank the dashes with chevrons below the card to keep controls clear of the copy and imagery. The active dash uses the accent color and extra weight. Cards slide across the stage in the direction of navigation. Reduced motion changes slides immediately. Keep a stable stage height and allow horizontal swipe while preserving vertical scrolling.

In carousel descriptions, link product references directly to their detail sections. Keep the same type size and weight as the surrounding sentence, with a faint dotted underline that turns solid and takes the accent color on hover or keyboard focus.

The room scenes are labeled illustrative applications. The banquet positions the film and poster in the photograph with CSS. The hallway WebP includes both pieces within the image, so it works without browser-composited overlays. Keep both pieces visible in mobile crops. Refer to the [asset record](market-update/scene-assets.md) before changing them.

Keep the applications visually distinct. Current athletes gather for a banquet screening. Future athletes walk through an athletics hallway where the film and poster sit among trophies, plaques, and team history. On the homepage, place “Illustrative application” in the bottom left of each image and use Explore college productions as the section’s primary link. On the dedicated page, include the film and poster links beside each illustration and a playable sample in the Season Films offer.

Club Sports uses the same controls and heading treatment for **YOUR families** and **FUTURE families**. The current-family image shows a season film at home. The prospective-family image shows discovery on a phone at a field. Label both as illustrative applications using Mansfield portfolio work and use Explore club productions as the section link. On `/clubs/`, name retention and recruitment and present facility use as an option.

For Phase 5, the Mansfield story leads into its films with three compact facts: the brief, work, and event use. Preserve the actual response films and original testimonials as the proof. A short bridge after the existing film/poster examples links to the club and college applications. Avoid claims of measured recruiting or retention results.

The Selected Work sections on Clubs and College Athletics identify their samples as high school work and link to the Mansfield premiere in context. Credit club or college work by organization when it is available to feature. Keep the college application scenes labeled as illustrations. The homepage’s high school invitation belongs with the Mansfield premiere. It pairs a playable Senior Tribute sample with catalog and inquiry links while Clubs and College Athletics remain the primary audience paths.

The homepage and premiere use the compact studio overview before the shared inquiry. Use Start a Project for general inquiries, Plan a [product] for product inquiries, and Plan this package on package cards. Open the form directly from each. Keep `#project` as a closing section with a native disclosure for optional prompts and the private-athlete-information guidance. Show the public email alias as a secondary link beside the closing inquiry action and in the footer.

Keep packages, founding rates, and the full price menus on the Clubs and College Athletics pages. Use four package cards in a two-column desktop grid and one mobile column, with Banquet Cut first and Founding Pilot emphasized, followed by the exact founding block, comparison table, and full offer menu. Pair prices with their coverage or material requirements. Keep the approved college compliance paragraph with the comparison and keep the tables readable at phone widths. Use category comparisons and keep competitor names and prices internal.

Carry the homepage taglines into the existing Productions and studio sections on the audience pages and into the applicable Films and Mansfield sections. Use the same claim with supporting copy that fits the audience and the proof. Program Stinger is the logo opener, with its own sourcing and pricing. Scoreboard Intimidation serves game-day screens.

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
- **Team Films.** Feature Season Story and Season End in the homepage Team Films grid. Feature Senior Tribute in the high school invitation. Each teaser identifies the product, opens its lead example, and links to its catalog section. The hero’s Watch the Films button opens the curated Films catalog.
- **Film catalog.** The `/films/` page uses product jump links and scrollable product sections. Group Season Story, Program Stinger, Season End, and Senior Tribute under Celebrating the season. Group Scoreboard Intimidation and Pregame Hype under Building game-day energy. Give each product a short pitch and one prominent example. Additional-example layouts are retained for curated catalog entries. Keep product and film titles visible so the Season End film named Spotlight is clearly identified.
- **Spotlights.** Give Spotlight and Spotlight Story their own homepage section and catalog group. Both formats can feature athletes or coaches. The homepage curates one lead per format: Sarah Jones and Aaron, with direct links to the full collections. The catalog retains Sarah and Hailey under Spotlight, and Kalissa, Haley, Emma, and Aaron under Spotlight Story, with their artwork, role labels, aspect ratios, and shared player. Neither current format needs a production label.
- **Posters.** Preserve the whole portrait composition, including credits and title treatment. Place the visible Enlarge poster link below the image so the artwork stays readable. Keep the image and link in one viewer trigger, and use the detail export for zoom.
- **Premieres.** Tell the story in the order the room experienced it. Use authentic setup, screening, and reaction media with short captions. For the Mansfield story, present Road to the Banquet and Senior Tribute Reactions as two playable film chapters, moving from preparation to audience response. Describe the November 17 event in the past tense.

Keep media lightweight with optimized WebP stills, explicit dimensions, and lazy loading below the fold. Keep the opening still eager and avoid a third-party player request until a visitor chooses to watch. Use motion for feedback or transitions, and honor reduced-motion preferences. Keep the navigation and media fallback links usable with JavaScript disabled.

Use the shared film preview and link for all products. Default to the embedded viewer, with a per-example `playback: 'youtube'` option to open YouTube in a new tab when needed. Archived examples retain that option for future review. Preserve portrait framing for embedded Pregame Hype. The viewer identifies the product, film, supplied year, and credits. Use compact display titles and keep the full YouTube descriptions in the source manifest.

Review at phone, tablet, and desktop widths. The current layout changes at 680px and 860px. Check long titles, image crops, visible keyboard focus, readable text, and the media viewer’s close and focus behavior.

## Testimonials

Place the homepage quote strip after the highlights and before the club invitation. Use a short curated rotation of five quotes at four-second intervals. Preserve space for the longest quote so the page does not jump.

Give the quote strip a quiet crossfade and keep the link to the full testimonial collection as its only control. Pause while hovered or focused, offscreen, in a background tab, while a viewer is open, or with reduced motion. Without JavaScript, show the first quote and the collection link.

The Mansfield story holds the fuller static selection after its film chapters, with additional voices inside a native expandable section. Keep historical years visible and avoid implying every quote describes the 2026 event.

## Original-music portfolio selection — November 22, 2026

Feature Tonight We Fight (2025) as the Season Story lead on the homepage and Films catalog, with the supplied high-five still. Born for This and Unstoppable are archived data, excluded from the active Season Story examples. Hide additional film examples at build time using showAdditionalExamples; preserve the layouts and older data for a future rights review. In the catalog, Spotlight and Spotlight Story explicitly override this default to display their current additional examples (Hailey Nieratko for Spotlight; Haley, Emma, and Aaron for Spotlight Story); the homepage now curates one lead per format. Older team-film sections remain hidden.

Present the rescored scoreboard example as Scoreboard Intimidation — the game-day opener, with the original K Productions music credit. On the premiere page, present the 2025 Season Story as related Mansfield work alongside the 2026 poster and logo-only Program Stinger.

Closing inquiry rows group the email and business phone in one left-aligned, vertically stacked contact block beside the Start a Project action. If there is not enough room, move the whole contact block below the action; never wrap the phone independently. The shared footer keeps its existing contact stack.

December 16: Posters is a dedicated page at `/posters/`, with full artwork, digital-delivery specifications, and an explicitly pending source-photo comparison. Do not depict printing, framing, or installation as studio services. Keep the existing YOUR/FUTURE college visuals and add the three-room framing and five delivery rows as text sections. PDF and source-image placeholders are intentionally labeled until the owner supplies assets. Do not restore the homepage pricing anchor or carousel Pause control.

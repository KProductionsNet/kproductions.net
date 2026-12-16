# Club and college website implementation

Phase 1 is approved, including a club-only homepage section 2 and a college-only section 3. **YOUR** and **FUTURE** carry the visual and conceptual distinction in the college cards. The carousel uses two dashes with descriptive accessible names.

## Current local work

- Phase 2 is implemented locally: two illustrative scene backgrounds generated and optimized; the actual film still and poster are separate, unmodified web images placed inside the displays. Both desktop and mobile compositions have been visually inspected. See [scene assets](scene-assets.md).
- Phase 3 is implemented locally: `/clubs/` and `/college-athletics/` use the approved Phase 1 copy, shared layout, existing film player, poster viewer, production process, studio information, and inquiry link.
- Phase 4 added club sports and the two-scene college slideshow before the curated portfolio. Each audience links to its dedicated page and one lead per Spotlight format links to the complete catalog.
- Keith approved Phase 4 before authorizing Phase 5.
- Phase 5 is implemented locally: the Mansfield brief/delivery/event-use summary and club/college bridge strengthen the existing authentic films and testimonials. Homepage and premiere now include a compact studio/production explanation. A shared inquiry section preserves audience-specific invitations and offers optional message prompts without changing the working form.
- Shared navigation exposes both audiences on desktop and through an accessible native mobile disclosure. Metadata now supports canonical URLs and page-specific share previews.
- Individual film examples have Athlete or Coach role labels. All current public samples and existing URLs remain in the catalog.
- The high school update places Senior Tribute and a selective inquiry invitation beside the Mansfield premiere. Season Story and Season End remain in the homepage Team Films grid. The audience pages identify Mansfield as high school portfolio work and link to the premiere as a case study. Keith owns any changes to the Tally form.

The college page shows both illustrative applications as a static page treatment. The homepage gives the compact, interactive version with both **YOUR** and **FUTURE** choices always visible.

December 11 review refinements: the label size gap is reduced while keeping YOUR/FUTURE prominent. The recruiting scene now shows a group walking past the film and poster among hallway trophies, plaques, and team history. On the dedicated College Athletics page, both captions link to the actual film and poster detail. The college Season Films offer includes a playable preview and catalog link.

## Editing locations

| Content or behavior | Source |
| --- | --- |
| Audience copy and approved compliance wording | `src/data/programs.ts` |
| Audience layout and proof selection | `src/components/ProgramPage.astro` |
| Scene background, copy, and display coordinates | `src/data/program-scenes.ts` |
| Unmodified artwork inside the illustrated rooms | `src/components/ProgramScene.astro` |
| Shared poster artwork and attribution | `src/components/PosterArtwork.astro` |
| Scoped production process and studio copy | `ProgramProcess.astro` and `StudioOverview.astro` |
| Shared inquiry destination and optional message prompts | `src/data/inquiry.ts` |
| Shared project section and audience invitation | `src/components/ProgramInquiry.astro` |
| Mansfield project summary and audience bridge | `src/components/MansfieldBrief.astro` and `ProgramBridge.astro` |
| Shared desktop/mobile navigation and metadata | `src/layouts/SiteLayout.astro` |
| Audience page and scene styles | `src/styles/programs.css` |
| Homepage club section, college controls, and rotation | `src/components/HomePrograms.astro` |
| Homepage audience layout and stable scene sizing | `src/styles/home-programs.css` |
| Curated homepage versus complete catalog Spotlights | `src/components/SpotlightFormats.astro` |

Phase 1 review files remain a historical approval artifact. Edit production copy in `src/data/programs.ts` from this point forward; the production build does not import the review module.

## Remaining coordinated work

Phase 4 is approved. The college slideshow uses a seven-second interval when visible and idle. Scene hover, focus elsewhere in the section, offscreen or background state, and an open viewer pause rotation. Manual scene selection switches it to manual navigation. Reduced motion provides manual operation. With JavaScript off, both illustrations appear in reading order, followed by the link to College Athletics.

Keith confirmed on December 11, 2026 that the existing form accepted and delivered submissions. The Dec 13 website update opens that same form directly from the hero and navigation. It sends `club`, `college`, or `general` on form links, including package buttons and the shared inquiry. Optional prompts and the contextual `#project` section remain available. Keith owns the Tally configuration and confirms recorded values and delivery after setup.

The [December competitive website plan](https://chatgpt.com/space/page_60c574d43aa8819182acae43a899de42) supersedes the earlier release timing. Keith authorized the indexing release on December 13. See the [release checklist](../maintenance.md#public-release) for sitemap verification and Search Console submission. January outreach can use direct links.

The first site-fix pass adds the premiere index and branded 404, labels Senior Tribute in the catalog, features Aaron on the homepage, and puts the poster action under the art. The live hallway reproduced blank displays in WebKit at 390px even though the hallway, poster, and film still each returned HTTP 200. The fix uses a single responsive composite. Keith confirmed that he published those fixes and the mobile image issue is resolved.

### Pricing and packages

Step 2 adds the package cards, audience menus, category comparison, and prices beside the existing Films catalog offers. The audience pages carry package and founding rates. The Dec 13 update places the comparison after the package cards and before the à la carte menu. The college compliance language stays with the comparison. Each package links to the existing form with its audience tag. Keep indexing on hold while pricing and the major changes are being finalized.

- The December 16 Comprehensive scope includes one Coach Spotlight Story and one Player Spotlight Story and one team or sport Stinger made from supplied professional season photography and captured Season Film footage. The Stinger is a new piece for a program starting out or a refresh of its existing Stinger. An institution-wide Stinger is a separate commission.
- Both audience menus show $650 Player Spotlight, $850 Player Spotlight Story, and $950 Coach Spotlight Story. The club group rate of $550 each for five or more applies to Player Spotlights only. Club or family commissions apply to player films on the club page. The athletics program commissions college work. Club players can use their highlight reels in college recruiting. College Spotlight uses remain general program marketing under the approved compliance language.
- Both season packages include Premiere Night production when the program plans a banquet or screening. Confirm event needs and the venue’s screen and seating as part of the quote.
- Founding rates are limited-time introductory prices subject to production capacity. Keith confirms availability during inquiry and may close the offer for clubs, colleges, or both.
- The Program Stinger Package gives the whole institution a shared opener from its existing video and professional photography archive. It includes a program-wide Stinger, a facility loop version, a social opener, and poster artwork for one featured program. The package is self-contained. Later refreshes are separate commissions.
- Reconcile the estimated package values before using them in public comparisons. The cards show the approved selling prices and list rates.
- Program Stinger appears in the package cards and menus, with a link to its dedicated Films entry.

### Homepage differentiator preview

Step 3 places six cards below the hero and ahead of the testimonials. The hero eyebrow includes college programs. The cards share a rotation timer with the testimonials and audience slideshows. The audience pages carry the same claims in their existing offer and studio sections. The homepage, Films catalog, and Mansfield story share the logo-only Program Stinger video. Scoreboard Intimidation now uses the remade original-music game-day opener (dBtkULflfVo). Search indexing stays on hold.

The carousel design preview uses full-width stages, centered dashes, and side chevrons for the highlights and college applications. At compact widths the chevrons sit below the card. The college slides carry the YOUR and FUTURE labels in the card content. Highlights stay on screen for nine seconds during automatic rotation, and manual selection leaves the visitor in control. The testimonial strip rotates quietly with only the link to the collection.

### Club release preview

The Club Sports homepage section pairs a season film at home for current families with phone-first discovery for prospective families. Both scenes use the shared carousel and link to `/clubs/`. The Clubs page names retention and recruitment and describes facility use as optional. The [scene asset record](scene-assets.md#club-application-scenes) covers the two generated settings and the Mansfield portfolio work shown in them.

### December 13 re-audit follow-up

The local build routes all inquiry CTAs straight to Tally. General inquiries pass `audience`. Product and package inquiries also pass `interest`. Keep the closing project section and its optional prompts. Keith manages the Tally fields and verifies capture and delivery. Poster navigation and offer links now use the dedicated `/posters/` page; existing homepage poster anchors remain usable. College Athletics displays one compliance paragraph beside the comparison table. The Scoreboard sample now uses the remade original-music game-day opener.

## Verification

Verified with the built static output on December 11, 2026:

- `pnpm build` passes and generates all five routes. The build reports dependency-comment warnings from Zod/Rollup but completes successfully.
- Homepage, Clubs, College Athletics, Films, and Mansfield premiere render at 360, 390, 820, and 1440 pixels without horizontal overflow or missing images.
- Mobile navigation exposes both audiences. Escape closes the menu and restores focus; the native disclosure still works without JavaScript.
- The college page contains both composed scenes, keeps the artwork within the desktop/mobile frames, emphasizes YOUR/FUTURE, and preserves the exact approved compliance paragraph.
- All six current individual catalog samples remain present, Aaron has the Coach label, and hidden historical examples remain excluded.
- Film viewer URL, close/focus behavior, poster detail, zoom, and focus restoration pass. The external player was intercepted for this check; actual streaming playback remains a later release check.
- Film access from both scene captions and the inline Season Films preview passes, including direct YouTube fallback links without JavaScript. The revised hallway composition was visually checked at desktop and phone sizes.
- Canonical and share metadata use the intended production URLs. The existing inquiry destination is preserved. Tally links and submissions are owner-tested, confirmed December 11; this implementation made no new submission and did not independently inspect inbox delivery.
- No-JavaScript scene reading and direct YouTube links pass. No publication, crawler-block removal, or sitemap submission has occurred.
- Phase 4 checks pass for homepage audience order and links, portfolio curation without catalog loss, stable scene height at all four widths, automatic rotation, manual/pause/play controls, arrow/Home/End keyboard navigation, hover/focus/offscreen pause and resume, reduced motion at load and preference change, film/poster viewer focus, and both static scenes without JavaScript. Rotation creates no video requests. The background-state check simulates the document visibility event; a real tab switch remains part of release review.
- Phase 5 checks pass for Mansfield facts and audience bridge links, both authentic event-film destinations and viewer focus, all 12 testimonials and historical years, separation of the 2025 related film from the 2026 event, shared inquiry destinations, privacy guidance, and keyboard/no-JavaScript optional prompts and process disclosures. No testimonial data, video IDs, or years were edited.

| Local result | Desktop | Mobile |
| --- | --- | --- |
| Clubs page | [1440px](screenshots/clubs-desktop.jpg) | [390px](screenshots/clubs-mobile.jpg) |
| College Athletics page | [1440px](screenshots/college-desktop.jpg) | [390px](screenshots/college-mobile.jpg) |
| Banquet composition | [Desktop](screenshots/banquet-desktop.jpg) | [Mobile](screenshots/banquet-mobile.jpg) |
| Facility composition | [Desktop](screenshots/facility-desktop.jpg) | [Mobile](screenshots/facility-mobile.jpg) |
| Integrated homepage | [Desktop](screenshots/home-desktop.jpg) | [Mobile](screenshots/home-mobile.jpg) |
| College feature — YOUR athletes | [Desktop](screenshots/home-college-your-desktop.jpg) | [Mobile](screenshots/home-college-your-mobile.jpg) |
| College feature — FUTURE athletes | [Desktop](screenshots/home-college-future-desktop.jpg) | [Mobile](screenshots/home-college-future-mobile.jpg) |
| Expanded Mansfield story | [Desktop](screenshots/mansfield-desktop.jpg) | [Mobile](screenshots/mansfield-mobile.jpg) |
| Club/college proof bridge | [Desktop](screenshots/mansfield-bridge-desktop.jpg) | [Mobile](screenshots/mansfield-bridge-mobile.jpg) |
| Compact studio/production overview | [Desktop](screenshots/studio-desktop.jpg) | [Mobile](screenshots/studio-mobile.jpg) |
| Shared inquiry | [Desktop](screenshots/inquiry-desktop.jpg) | [Mobile](screenshots/inquiry-mobile.jpg) |

The [expanded optional inquiry prompts](screenshots/inquiry-prompts-mobile.jpg) show how a visitor can supply context in the existing form.

The [mobile static fallback](screenshots/home-college-nojs-mobile.jpg) shows both applications without JavaScript.

The inline college production offers are also captured in the [production section screenshot](screenshots/college-productions-desktop.jpg).

The local production preview is at `http://127.0.0.1:4392/` while its preview process is running. The Phase 1 review remains a separate artifact at the earlier review URL.

## December 16 punch-list revision

The [December 16 acceptance record](../dec16-punch-list.md) supersedes earlier package scope, founding mechanics, and poster-service references in these historical notes. Current offers are digital-only for poster delivery, four package cards with the approved new price/scope, the exact fall-2027 founding commitment, and explicit college delivery and three-room sections. Google Tag Manager GTM-MHVX5PCK is installed for production; account-side tag configuration and reporting still require verification. The college PDF and source-photo comparison are labeled placeholders by owner direction; calls use Tally. This work is local and does not assert a deployed release.

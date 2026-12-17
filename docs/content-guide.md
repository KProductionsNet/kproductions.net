# Content guide

## Club and college update drafts

The accepted December market update is being prepared in phases. [Phase 1](phase-1/README.md) holds the approved copy and layout review. The [market update handoff](market-update/README.md) tracks the local implementation. Audience copy now lives in `src/data/programs.ts`, with the shared page in `src/components/ProgramPage.astro` and routes at `/clubs/` and `/college-athletics/`. Production pages do not import the Phase 1 review module. Preserve its files as the approval artifact.

The college scenes are photographic illustrations with actual, unmodified portfolio work rendered inside their display frames. Update `src/data/program-scenes.ts` and `ProgramScene.astro` together when changing the scene composition. Keep the illustrative caption and photography credit; source masters and prompts live in the production workspace, as described in the [scene asset record](market-update/scene-assets.md).

`FilmExample.role` identifies Athlete or Coach on individual examples. The shared film preview displays this label; Aaron’s Spotlight Story is labeled Coach. Keep product names, film names, and roles distinct.

The homepage Club Sports and College Athletics slideshows use `src/components/HomePrograms.astro` and `src/styles/home-programs.css`. Edit scene copy and display placements in `src/data/program-scenes.ts`. Both slideshows use the compact `ProgramScene.astro` layout, captions over the images, and a primary link to their audience page. For inline product references in the scene and highlight descriptions, use the product’s `proofHref` from `src/data/offers.ts`. The club scenes label the Mansfield portfolio work inside the generated settings. Edit the retention and recruitment pillars on `/clubs/` in `src/data/programs.ts`. The dedicated College Athletics page includes the film and poster proof links.

The homepage retains three team-film leads, labels Senior Tribute as a high school offering, and shows one lead per Spotlight format. `SpotlightFormats.astro` renders additional examples only in catalog mode. The complete six current individual samples remain available at `/films/`; curating the homepage must not remove catalog work.

The December site fixes feature Sarah Jones and Aaron on the homepage. The Films catalog leads Spotlight Story with Kalissa and includes the remaining examples in their existing order. Senior Tribute carries the high school offering label in both places. `/premieres/` lists published stories from the premiere collection, newest first. Start the list and story links from the same collection entry so draft events stay out of both.

## Edit prices and packages

`src/data/offers.ts` holds prices, source requirements, package inclusions, and the founding-offer settings. The hero carousel, audience package cards and menus, poster offer, and Films pricing read this data. Keep package and founding rates on the audience pages. A film’s price includes original K Productions music cleared for the agreed channels. Keep historical sample credits as supplied. Scope an original composition written for a specific program separately.

`src/data/differentiators.ts` holds the shared taglines and the six homepage cards in display order. Edit the supporting audience copy in `src/data/programs.ts`. Use a Films example for playback where possible so its credits are shared, and use `offer` to show the current starting price. The homepage, Films catalog, and Mansfield story all use the logo-only sample in `products['program-stinger'].examples` in `src/data/films.ts`. Update the example there to change the video across the site.

The Season Films highlight uses `Goalie Breathing.png` as `/media/mansfield-goalie-breathing.webp`. The Spotlight Stories highlight uses `Aaron Spotlight Cry.png` as `/media/mansfield-aaron-interview.webp`. Keep `/media/tonight-we-fight.webp` for the *Tonight We Fight* film previews and related-work still next to its watch link. Choose distinct Mansfield stills for the audience scenes.

Founding rates are limited-time introductory prices subject to production capacity. Keith confirms availability during inquiry and can end the offer for either audience. Set that audience’s `foundingOffer.available` flag to `false`, then rebuild and deploy to display standard rates there. Verify both audience pages when changing rates.

Both audience menus and the Films catalog show the same founding and list rates for Player Spotlight and Player Spotlight Story. Edit those rates and the shared eligibility note in `src/data/offers.ts`. Club or family commissioning applies to club player films. The athletics program commissions college films. On the club page, describe how a player can share their Spotlight reel with college coaches. On the college page, describe team recognition and general program marketing under the existing compliance language. Senior Tribute pricing appears in Films as a high school offering.

Comprehensive includes one Coach Spotlight Story and one Player Spotlight Story, a team Stinger, and the revised December 16 scope. Pregame Hype shorts and additional Spotlight Stories are à la carte. The Stinger uses supplied professional photography and captured Season Film footage. Quote institution-wide Stingers separately. Club families or programs may buy additional Player Spotlight Stories or Player Spotlights. Founding Pilot and Comprehensive include Premiere Night production when a screening is planned; Banquet Cut includes supplied-footage editing, poster artwork, a delivery-date guarantee, and one revision round.

The Program Stinger Package uses the institution’s existing video and professional photography. It includes a program-wide Stinger, a facility loop version, a social opener, and poster artwork for one featured program. It comes from the supplied archive and does not include on-site filming or a future refresh. A refresh can be commissioned separately. The standalone Stinger starts at $950 for one team or sport and $1,450 for a program-wide opener. A program-wide Stinger represents every sport in the logo using a balanced selection of supplied photos and video.

Package buttons open the shared Tally form with the audience tag and the package’s `inquiryInterest` from `src/data/offers.ts`. Confirm Tally records both tags after Keith configures the fields.

Phase 5 adds `MansfieldBrief.astro` for the event brief/delivery/use summary and `ProgramBridge.astro` for the club/college applications after the existing proof. Both are currently restricted to the Mansfield story. Keep the actual response in the two event films and supplied testimonials, and distinguish the related 2025 Season Story from the 2026 banquet.

`StudioOverview.astro` supports a compact homepage/premiere version, with production-model copy and a native process disclosure. Audience pages keep their existing fuller studio/process sections. `ProgramInquiry.astro` now supplies the shared project section for the homepage, Clubs, College Athletics, and Mansfield story. Audience invitations remain specific; the generic invitation and privacy guidance come from `programs.ts`.

## Find the part you want to change

| I want to update… | Edit here |
| --- | --- |
| Homepage headline, introduction, product descriptions, or calls to action | [Homepage](../src/pages/index.astro) |
| Film products, examples, YouTube links, credits, or homepage selections | [Shared film catalog](../src/data/films.ts) |
| Catalog grouping and presentation | [Film data](../src/data/films.ts) and the [Films page](../src/pages/films.astro) |
| Hero image or other web imagery | [Web media folder](../public/media/) and the page or data entry that references it |
| Mansfield premiere date, summary, story, or coverage photos | [Mansfield premiere Markdown](../src/content/premieres/mansfield-2026.md) |
| Premiere program film, poster, or shared story layout | [Premiere route template](../src/pages/premieres/%5Bslug%5D.astro) |
| Poster product copy, artwork, or credit | [Poster component](../src/components/Poster.astro), shared [artwork](../src/components/PosterArtwork.astro), and the premiere template if it uses the same artwork |
| Navigation, studio signature, or footer | [Shared layout](../src/layouts/SiteLayout.astro) |
| Start a Project invitations, optional prompts, and shared form link | [Inquiry component](../src/components/ProgramInquiry.astro), [inquiry data](../src/data/inquiry.ts), and [audience copy](../src/data/programs.ts) |

Files under `public/media/` are referenced on the site as `/media/filename.webp`. Use lowercase, hyphenated names for new assets. Keep the full-resolution originals and production files in their source locations.

The 2026 stills are in `Events/2026 Mansfield Banquet/Video Stills/` in the separate D:/Repos/kproductions production repository. Both hero crops come from `Victory.png`. The logo derivatives come from `K Productions Logo.ai`, and the poster variants come from `2026 Girls Soccer Mansfield Poster 24x36.jpg` in the Mansfield banquet deliverables.

## Update a film or the homepage hero

1. Use the source manifest in D:/Repos/kproductions/Website Reference/Site Content Manifest.txt as the source for the supplied examples and credits. Gather the cleared YouTube link, a compact display title, matching artwork, and any intended starting time. Check the captions and confirm embedding is allowed. For `https://www.youtube.com/watch?v=8lSdy9shgLs&t=526`, enter `videoId: '8lSdy9shgLs'` and `start: 526` in the film data. Omit `start` for normal playback.
2. Add or update the example inside the appropriate entry in `products`. Use a unique `id`, and include `title` and `videoId`. Add credits when supplied. Include a year only when supplied. Each product’s first example is its lead and needs `artwork` with `src`, `alt`, `width`, and `height`. Use `orientation: 'portrait'` for vertical films. The premiere page’s related-work section uses `featuredFilm`, currently the first Season Story example, Tonight We Fight (2025). The homepage hero’s Watch the Films button opens the curated Films catalog.
3. For a new hero frame, prepare separate desktop and mobile crops. The current exports are `mansfield-team.webp` at 1440×810 and `mansfield-team-small.webp` at 800×645. Check the text against the desktop frame and keep the subject visible in the mobile crop. Change the homepage credit with the image.
4. Open the film from the preview and test playback, credits, and the direct YouTube link. Keep each timestamped segment as its own example. Unstoppable, Never Grow Up, and Legend share one YouTube ID but use different IDs and offsets of 526, 721, and 1011 seconds. Keep `examples: []` for a Spotlight format while its samples are in production. Adding the finished examples to that array automatically replaces the production label on the homepage and in the catalog.

The `homepageProductIds` list selects Season Story and Season End for the Team Films grid. The selective high school invitation at `/#high-school` sits beside the Mansfield premiere and uses the lead Senior Tribute film from `products`. The catalog marks Senior Tribute as high school only and shows its price from `src/data/offers.ts`. `productGroups` controls the catalog groups, their order, and their product jump links. Preserve established product keys because they are also the anchors used in shared links. A new product needs a `products` entry and a place in its group’s `productIds`. The header opens `/films/`, while `/#films` and `/#spotlights` remain direct links to the homepage sections.

Set `playback: 'youtube'` on an example to open its real YouTube watch page in a new tab wherever that example appears. Omit `playback` or set `playback: 'embed'` to use the embedded player. Both modes preserve the configured starting timestamp. The archived Born for This entry uses `playback: 'youtube'` to work around its YouTube embed error. Any archived example must pass a separate content/rights review before it is restored.

Current lead artwork exports use Calling the shot, Superhero Introduction, The Spotlight, Senior Tribute Nostalgia, and Hype from the supplied video stills. Pregame Hype uses the matching vertical artwork from `images/image6.png` in the NEFC proposal archive. Older examples use text links alongside their product’s lead film. Assign matching artwork when promoting a different example to lead.

## Complete or add a premiere story

1. Edit the Mansfield Markdown file, or use it as a starting point for a new file in `src/content/premieres/`. Give a new story a distinct slug, such as `club-2027.md` for `/premieres/club-2027/`. Keep established slugs stable so previously shared links keep working.
2. Set the title, quoted ISO date (`"2026-11-17"`), location, and one-sentence summary in the YAML block at the top. Put the narrative after the closing `---`. Use the chapters to tell the story of the setup, the screening, and how people responded. Add a media block under a chapter when its cleared image is ready.

   ```yaml
   chapters:
     - title: Before the doors open
       description: Describe what K Productions did to prepare the room.
       media:
         src: /media/mansfield-2026-setup.webp
         alt: A projection screen and sound equipment ready for the banquet.
         caption: Sound check before guests arrived. Photo by the credited photographer.
   ```

3. Replace planned-coverage copy with what happened and use the actual media credits. A chapter without `media` displays a planned-coverage panel. Chapters accept a still image in media or a video in film. Video chapters use the shared preview and viewer. The film object contains id, title, videoId, artwork (src, alt, width, height), and an optional playback setting of embed or youtube.
4. Update the program section with the right film and poster. The current template generates a page for each Markdown entry and shares Mansfield-specific program content across all of them. Move program details into per-story data before featuring a second event with its own work. The homepage currently features Mansfield explicitly. The header and homepage now link to the published Mansfield story.
5. Set `draft: false` when the story is complete to include its route in the public build. Update the homepage's upcoming-event copy and restore a link to the completed story. Draft stories are excluded from the public build. Follow the [release checklist](maintenance.md#public-release) before publishing.

## Update a poster or inquiry path

- **Poster.** Export a small image, a regular display image, and a larger detail image. Update the source set, dimensions, full-size link, alt text, and photography credit. For the Mansfield poster, the current variants are 500, 900, and 1800 pixels wide. Check the complete 2:3 artwork and the zoom viewer at desktop and mobile sizes.
- **Inquiry.** Use `InquiryLink.astro` for direct inquiry links. `src/data/inquiry.ts` holds the Tally destination, interest values, and optional message prompts. Links pass `club` from Clubs, `college` from College Athletics, and `general` elsewhere. Add `interest` when a link names a product or package. Keep `#project` for the closing information, optional prompts, and privacy guidance. `ContactEmail.astro` provides the public email alias and page-specific subjects for the footer and closing inquiry. `ContactPhone.astro` provides the business phone link in the shared footer, shared project inquiries, and Films closing invitation. Update `businessPhone` in `src/data/inquiry.ts` to change the displayed number (508.964.0881) and international `tel:` link (tel:+15089640881) together. Keith manages the Tally fields and confirms recorded values and delivery.

## Editorial review

Preview the affected pages with the [local commands](../README.md#run-locally). Read the copy aloud, follow its links, and look at the result on a phone. Confirm the names, dates, footage, music, attribution, and publication clearance for identifiable athletes and attendees. Include a short summary of the changes and, for a visual update, a desktop or mobile screenshot in the review.

## November 2026 examples and premiere update

Spotlight features Sarah Jones (4jKW63dn3Wc) as its lead portrait preview and Hailey Nieratko (zZsoXJaSsgA) as a second full video preview underneath it on both the homepage and Films catalog. Hailey uses a landscape YouTube thumbnail exported to /media/hailey-nieratko.webp and a Watch Hailey Nieratko button with the shared viewer and direct YouTube fallback; no year or credits have been supplied. Add artwork and dimensions for every additional Spotlight example so it receives a full preview rather than a text-only link. Spotlight Story now features Kalissa (cfuOZRXh_Ms) as a full landscape preview on both pages, with a Watch Kalissa button and the shared viewer/direct YouTube fallback. Its supplied thumbnail is exported from Q:/Active Projects/MHS/2026 Banquet/Footage/Thumbnails/Kalissa Spotlight.png to /media/kalissa-spotlight-story.webp (1200 x 675). No year or credits have been added because they were not supplied. Haley (cWEqDhZoh8s) is the second full Spotlight Story preview beneath Kalissa on both pages, with a Watch Haley button. Her supplied thumbnail is exported from Q:/Active Projects/MHS/2026 Banquet/Footage/Thumbnails/Haley Spotlight.png to /media/haley-spotlight-story.webp (1200 x 675). Keep Haley’s Spotlight Story separate from Hailey Nieratko’s Spotlight example. Emma (4cb6c98CFqo) is the third full Spotlight Story preview, beneath Kalissa and Haley on both pages, with a Watch Emma button. Her supplied thumbnail is exported from Q:/Active Projects/MHS/2026 Banquet/Footage/Thumbnails/Spotlight Emma.png to /media/emma-spotlight-story.webp (1200 x 675). Aaron (8gHvH0LHzjo) is the fourth full Spotlight Story preview, after Emma on both pages, with a Watch Aaron button. His supplied thumbnail is exported from Q:/Active Projects/MHS/2026 Banquet/Footage/Thumbnails/SpotlightAaron.png to /media/aaron-spotlight-story.webp (1200 x 675). Spotlight Story sets showAdditionalExamples: true to display all four current films while the older team-film examples stay hidden. Both Spotlight formats now have finished examples; the empty-format production label remains available for future formats.

The Mansfield premiere entry has draft set to false and two completed film chapters: Road to the Banquet (ciM63BU87v4) and Senior Tribute Reactions (ibSBGsLZKy0). Both use the shared embedded viewer with direct YouTube fallback links and optimized copies of their YouTube thumbnails. The second chapter has no comingSoon flag. Its final public title is Senior Tribute Reactions. Update video IDs, titles, descriptions, and artwork together in the premiere Markdown when replacing a film. The homepage invitation points to the story and labels it Watch the premiere films. Draft premiere entries continue to be excluded from public routes.

## Add or curate testimonials

Edit `src/data/testimonials.ts` for the shared quote text, supplied author name, confirmed role, year, and stable ID. Keep original wording in `text` and use an optional `excerpt` for a shorter verbatim passage. Excerpts are labeled on the site. Chris Joynes and Chris Jones have separate attributions and roles. Lauren Herpst Rogers uses an excerpt of her first two sentences, with her full supplied wording in the data.

`homepageTestimonialIds` selects and orders the short homepage rotation. Aim for five concise quotes that convey emotional impact, craft, and replay value. `featuredTestimonialIds` selects the full quotes shown first on the Mansfield story. The remaining records appear under More voices, across the seasons. All twelve supplied quotes are represented. Source social URLs are omitted from the public presentation.

Use `TestimonialStrip.astro` for the homepage band and `TestimonialCollection.astro` for the static collection at `/premieres/mansfield-2026/#testimonials`. The collection is restricted to the Mansfield slug; a second event needs its own quote selection. Confirm attribution and permission to publish when adding quotes, following the existing editorial review.

## Portfolio visibility and music references

Tonight We Fight (2025) is the active Season Story lead, with artwork exported from the owner-supplied Tonight We Fight 2.png to /media/tonight-we-fight.webp. Born for This and Unstoppable are preserved in archivedSeasonStories, outside the active products array. They are not public page examples. The other historical examples remain in their product data, but showAdditionalExamples is false: the build omits their links and metadata rather than merely hiding them with CSS. Keep this false until the additional examples have been reviewed for reuse. A product can override this default with showAdditionalExamples: true; Spotlight does so to display the newly supplied Hailey example alongside Sarah Jones.

To restore older sections, review every secondary example and its music, then set showAdditionalExamples to true globally or on the reviewed product. To restore an archived Season Story, explicitly move its record back into products['season-story'].examples, provide artwork if it becomes lead, and check the rendered pages. This is editorial visibility, not a rights-status guarantee. Data in this public source repository remains readable.

Scoreboard Intimidation now uses the remade, rescored film dBtkULflfVo, displayed as Scoreboard Intimidation — the game-day opener. Keep the stable example ID `mansfield-game-day-opener` and `/films/#scoreboard-intimidation` anchor. The owner confirmed that all currently presented video work now uses original music; this example credits Original K Productions music. Retired third-party-music examples remain excluded from rendered pages.

The 2026 Mansfield banquet playlist on YouTube includes Born for This and Banquet Speeches, outside the curated Films catalog. Audit any external playlist before linking it on the website. Review public PDFs, media exports, YouTube thumbnails, and externally hosted films independently of the catalog. Keep the 2025 related film clearly distinguished from the 2026 premiere program.

When adding or replacing a film, add its verified first-publication timestamp with timezone to `src/data/video-publication-dates.ts` under the YouTube video ID. The site uses that timestamp in its video search markup. The preview remains available while a publication date is pending.

## Share the website with another agent

Use `docs/website-content.md` for a single-file reading edition of the current local website. It includes rendered carousel/expandable content, audience positioning, prices and package conditions, portfolio metadata, and page-by-page copy. `public/website-content.md` is identical and will be reachable at `/website-content.md` after deployment. Treat it as generated evidence of the website, not a second source of business policy. After editing copy/data, run `pnpm build` and commit both generated files with the site change. See the maintenance guide for export scope and verification. Media and PDFs are linked rather than transcribed; private business-plan details not stated on the site are deliberately not invented.

The Scoreboard Intimidation preview uses the owner-supplied Intiimidation.png thumbnail from K:/K Productions/Projects/Schools/MHS/2026/Girls Soccer/Thumbnails/, exported to /media/scoreboard-intimidation.webp at 1200 x 675. Preserve the full stadium-screen composition.

## December 16 approved offer update

See [the implementation and acceptance record](dec16-punch-list.md). Poster delivery is digital-only. `posterDelivery` and `posterSource` in offers.ts carry the exact approved delivery and photography-rights wording. Keep one paired occurrence in the main poster context on Home, Clubs, College Athletics, Films, and Posters. Package cards and audience pricing menus list the deliverable and price without repeating the poster policy. Navigation and offer links open `/posters/`; the homepage `#posters` section still works. The source-photo comparison is intentionally labeled Coming soon until approved before assets arrive.

The audience package order is Banquet Cut ($1,850), Program Stinger Package ($2,450), Founding Pilot ($3,450 founding / $3,950 list), Comprehensive Season ($5,950 founding / $7,950 list). The Pilot value line is the owner-approved “About $5,300 of à la carte value.” Comprehensive includes one Coach and one Player Spotlight Story, no Pregame Hype shorts, and a facility loop plus web/social set for both audiences. Keep exact founding terms in `src/data/college-details.ts`; the audience controls whether college or club programs are named. Both offers target fall 2027, signed by June 30, 2027. `foundingOffer.available` remains the explicit publishing switch.

`college-details.ts` also owns the five exact delivery rows and three-room framing. The existing college compliance paragraph stays verbatim once on College Athletics; do not duplicate it or offer high-school Senior Tribute to colleges. The homepage Spotlight Stories differentiator displays the explicitly approved From $650; the standalone interview-led Player Spotlight Story menu lists $450 founding and $850 list. Do not automatically equate this homepage card label with that menu rate.

The college Call link opens the current Tally form with audience=college and interest=15-minute-call. The PDF link currently targets the on-page “PDF coming soon” notice. Replace it with the real cleared PDF URL and remove the notice when Keith supplies the file. No appointment is automatically booked and no Tally configuration is edited.

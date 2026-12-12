# Engineering and release guide

## Repository ownership and update flow

D:/Repos/kproductions.net is the canonical website checkout. Website code, copy, product data, web assets, PDFs, and the design and maintenance guides belong here. Its GitHub repository is daddyfreds/kproductions.net.

D:/Repos/kproductions holds production masters and internal business material. Export selected images, clips, and documents from that workspace into this site's public folder when they are ready for public release. Keep source project files, private proposals, and internal planning in the production repository.

1. Open D:/Repos/kproductions.net and edit the website there. Add public files directly to public/ and update the relevant guide alongside workflow or design changes.
2. Preview locally, run pnpm build, and review the Git diff and the affected pages.
3. Commit the reviewed changes and push to main in daddyfreds/kproductions.net.
4. Run Actions > Publish website > Run workflow on main. Wait for success, then check https://kproductions.net and the changed routes or files.

The earlier D:/Repos/kproductions/website folder is an archived prototype. Website edits start in the canonical checkout. The original content manifest is retained separately at D:/Repos/kproductions/Website Reference/Site Content Manifest.txt. The old prototype folder can be removed as a separate cleanup once its archival documentation and preserved reference are committed in the production repository.

## How the site fits together

K Productions uses Astro in static mode. Build output goes to `dist/`. The prototype renders `/`, the full catalog at `/films/`, and premiere story routes only when their `draft` flag is false. The homepage features Team Films, Spotlights, Posters, Premieres, and Start a Project. [Astro config](../astro.config.mjs) sets `https://kproductions.net` as the production site URL and uses trailing slashes. Asset and navigation URLs assume deployment at the root of a domain.

| Area | Responsibility |
| --- | --- |
| [Pages](../src/pages/) | Homepage, routes, and page-level composition |
| [Layout](../src/layouts/SiteLayout.astro) | Document metadata, navigation, footer, and shared browser-side media viewer |
| [Components](../src/components/) | Reusable poster, film preview and link, and Spotlight formats |
| [Film data](../src/data/films.ts) | Shared products, catalog groups, examples, artwork, credits, and homepage selection |
| [Premiere collection](../src/content.config.ts) | Validates the Markdown front matter and feeds the static premiere routes |
| [Styles and assets](design-guide.md) | Shared CSS tokens and web-ready media |

The YouTube player is created on click with the privacy-enhanced embed domain. The anchor is a direct YouTube link, including the configured start time. The shared dialog removes the iframe on close and restores focus. The poster viewer uses the same dialog and links directly to the detail file.

Film examples can set `playback: 'youtube'` to open the watch page in a new tab. The shared film link sets `target="_blank"` and `rel="noopener noreferrer"`, and omits the dialog hook. The default `embed` mode uses the existing viewer. Archived examples preserve their playback settings; Tonight We Fight is now the embedded Season Story lead across the homepage, catalog, and premiere related-work section.

Example IDs identify individual works, including different segments of the same upload. Film links pass the product label, year, credits, and orientation to the shared viewer. The catalog keeps all products visible through ordinary anchors and scrolling, and the Spotlight component reads the same data on both pages.

Keep changes in website source, and review the Git diff for generated output or unrelated production material. The [ignore rules](../.gitignore) cover `dist/`, `node_modules/`, `.astro/`, and local `.tooling/`. Use the committed pnpm lockfile and the build approvals for esbuild and sharp in [pnpm-workspace.yaml](../pnpm-workspace.yaml).

## Verify an update

Include `/clubs/`, `/college-athletics/`, `/premieres/`, the Mansfield story, and an unknown route in release checks. Verify that unknown routes return the branded 404 with a 404 status. Review both illustrations at phone and desktop widths, role labels, shared navigation, metadata, and media viewer behavior. Keep crawler blocks until Keith explicitly says the site is finished. See [market update status](market-update/README.md).

The college slideshow lives in `HomePrograms.astro`. Check seven-second rotation, manual selection pausing until Play, rotation while Play retains keyboard focus, scene hover and other focus pauses, offscreen/background pause, reduced motion, and both scenes with JavaScript disabled. Confirm inactive links stay out of focus, scene switches preserve stage height, media dialogs restore focus, and a film player loads only on request. Confirm both hallway artworks at 360, 390, and 430px. Verify the affected phone and a real tab switch during release review. Check the two homepage Spotlight leads and all six catalog examples.

`src/lib/carousel-motion.ts` schedules automatic rotation for the homepage’s three carousels. Test a tall viewport with several carousels visible and confirm only one advances. Check that manually operating a second carousel pauses the first, and that scrolling away allows the next visible carousel to advance. Open a media viewer, change the motion preference, and test eight-second highlight rotation, keyboard controls, swipe, and the static six-card fallback.

1. From the repository root, run `pnpm install --frozen-lockfile` when setting up the checkout, then `pnpm build`. Use `pnpm preview` to inspect the built pages. The [README](../README.md#run-locally) also has the development command.
2. Open the homepage and affected story routes. Check navigation, calls to action, correct image loading, and page titles. For layout changes, test narrow mobile, tablet, and desktop widths, plus keyboard focus and reduced motion.
3. For media changes, verify embedded playback or new-tab navigation according to the example’s `playback` setting. Check the actual video, direct YouTube fallback, timestamps, portrait framing, credits, poster zoom, and Escape returning focus to the trigger. Check the direct links with JavaScript disabled. Confirm every manifest example appears under the right product and that catalog jump links and homepage selections land in the intended sections.
4. When changing the inquiry destination, form fields, or delivery configuration, verify the public flow with a clearly labeled test and confirm the success screen and receipt with the owner. For this copy/link update, Keith confirmed on December 11, 2026 that the existing Tally links and submissions work; preserve that owner-tested flow without another submission or mailbox integration.

Phase 5 centralizes the unchanged Tally URL and optional prompts in `src/data/inquiry.ts`. Check the shared project section on the homepage, audience pages, and Mansfield story, including native prompt/process disclosures with keyboard and JavaScript disabled. No audience/product query parameters or hidden-field mapping are implemented. The public form was inspected read-only; no form configuration, submission, or delivery settings were changed. Owner confirmation supplies the delivery check for this phase.

## Public release

The site soft-launched on November 12, 2026 at https://kproductions.net, with HTTPS and domain redirects verified. This dedicated repository is the canonical website source. The Tally inquiry form is connected and the owner confirmed notification delivery. See [launch progress](launch.md) for the release record. The Mansfield premiere route is now enabled with the updated Road to the Banquet and the completed Senior Tribute Reactions chapter. Search indexing remains deferred pending a separate review.

During the November 12, 2026 review, the owner confirmed that the final films are private or scheduled until the premiere. Their final URLs are already wired into the site. Recheck actual embedded playback after the videos are released and update this note when that check is complete. The viewer’s direct YouTube fallback is available during review.

- [ ] Review every route and every file copied from `public/`. Draft premiere stories are excluded from generated routes. Review the homepage teaser separately. Keep draft story routes out of the public build and confirm the exported media is suitable for publication. The prototype’s `noindex` metadata and `robots.txt` block are crawler directives.
- [ ] Verify the public navigation, canonical domain, and paths. Keep `noindex` and the `robots.txt` crawl block through interim deployments. Enable indexing only after Keith confirms the pricing and major website changes are final and explicitly authorizes indexing.
- [ ] Use the dedicated `daddyfreds/kproductions.net` GitHub repository. Source is at its root. Production masters and earlier references remain in D:/Repos/kproductions.
- [ ] Use the prepared `.github/workflows/deploy.yml` workflow. In repository Settings > Pages, choose GitHub Actions. Push a reviewed commit to main, then run Publish website from Actions. Deployments are manually triggered. The workflow installs and builds with Astro, uploads the static output, and deploys the Pages artifact.
- [ ] Verify domain ownership in GitHub. Check the authoritative DNS provider before changing records. If Namecheap is hosting DNS, follow its GitHub Pages setup for the apex records and the `www` CNAME. Preserve mail and domain-verification records. Enable HTTPS in Pages and confirm that `www.kproductions.net` redirects to `https://kproductions.net`.
- [ ] On the live domain, verify the homepage, a direct premiere URL, assets, video playback, and inbox delivery. Record the release commit and the deployment result. To roll back a broken site release, redeploy a known-good commit from the same release repository.

[Astro and GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) · [GitHub domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) · [Namecheap DNS setup](https://www.namecheap.com/support/knowledgebase/article.aspx/9645/2208/how-do-i-link-my-domain-to-github-pages/)

## Testimonial behavior checks

Shared data lives in `src/data/testimonials.ts`; the homepage strip and Mansfield collection read it directly. No third-party carousel or tracking service is used. The four-second timer runs only while the strip is visible and idle. CSS transitions crossfade both quotes over 750ms; delayed visibility lets the outgoing quote finish fading while the hidden attribute removes it from the accessibility tree. Native back and next buttons provide manual navigation, and a native details element exposes the additional static quotes.

When changing this feature, check automatic rotation, hover/focus pause, autoplay resuming after manual navigation, manual navigation, tab visibility, and reduced motion. Check keyboard focus and manual announcements, the static anchor, all names and years, no-JavaScript reading, and mobile layout without jumps or horizontal overflow. Run `pnpm build` before review. Publishing remains a separate manual workflow.

## Hidden historical film sections

showAdditionalExamples in src/data/films.ts provides the default for secondary examples in Films and Spotlight layouts. A product-level showAdditionalExamples overrides that default. Keep the global setting false for older team films; Spotlight explicitly sets true to display Hailey Nieratko alongside Sarah Jones in the catalog, and Spotlight Story sets true to display Haley, Emma, and Aaron beneath Kalissa there. The homepage limits both formats to their lead examples. The build must omit hidden historical examples and their data-music metadata while retaining all six current links across the catalog Spotlight sections. Retired Season Stories are stored separately in archivedSeasonStories. Confirm Tonight We Fight appears once in the Season Story catalog section, all primary film links still work, and scoreboard/intro metadata uses general music wording. No automatic changes are made to the external YouTube playlist, uploaded videos, public PDFs, or historic Git commits.

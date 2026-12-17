# Engineering and release guide

## Repository ownership and update flow

D:/Repos/kproductions.net is the canonical website checkout. Website code, copy, product data, web assets, PDFs, and the design and maintenance guides belong here. Its GitHub repository is KProductionsNet/kproductions.net.

D:/Repos/kproductions holds production masters and internal business material. Its origin is `https://github.com/KProductionsNet/kproductions.git`; confirm each checkout’s remote with `git remote -v` before pushing. Export selected images, clips, and documents from that workspace into this site's public folder when they are ready for public release. Keep source project files, private proposals, and internal planning in the production repository.

1. Open D:/Repos/kproductions.net and edit the website there. Add public files directly to public/ and update the relevant guide alongside workflow or design changes.
2. Preview locally, run pnpm build, and review the Git diff and the affected pages.
3. Commit the reviewed changes and push to main in KProductionsNet/kproductions.net.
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

Include `/clubs/`, `/college-athletics/`, `/premieres/`, the Mansfield story, and an unknown route in release checks. Verify that unknown routes return the branded 404 with a 404 status. Check that `/posters/` renders its dedicated page and the Posters navigation opens it. The former redirect was removed for the December 16 update; Astro includes the page in the existing sitemap integration. Review both illustrations at phone and desktop widths, role labels, shared navigation, metadata, and media viewer behavior. See [market update status](market-update/README.md).

Both audience slideshows live in `HomePrograms.astro`. Check seven-second rotation, manual navigation taking over after selection, scene hover and focus pauses, offscreen/background pause, reduced motion, and both scenes in each slideshow with JavaScript disabled. Confirm scene switches preserve stage height and the illustrations, portfolio art, and captions stay in frame at 360, 390, and 430px. Check media playback and focus on the dedicated College Athletics page. Verify an actual phone and a real tab switch during release review. Check the two homepage Spotlight leads and all six catalog examples.

`CarouselControls.astro` and `src/lib/carousel.ts` share the controls, directional slide, and swipe behavior. `src/lib/carousel-motion.ts` schedules rotation. Test a tall viewport with several carousels visible and confirm only one advances. Check full-width stages, vertical chevron alignment on desktop, centered indicators at all widths, and compact controls below the stage. Check nine-second highlight rotation, direct selection by dash, open media, reduced motion, keyboard and swipe controls, and the static six-card fallback.

1. From the repository root, run `pnpm install --frozen-lockfile` when setting up the checkout, then `pnpm build`. Use `pnpm preview` to inspect the built pages. The [README](../README.md#run-locally) also has the development command.
2. Open the homepage and affected story routes. Check navigation, calls to action, correct image loading, and page titles. Confirm anchor links leave the target visible and clear of the header. For layout changes, test narrow mobile, tablet, and desktop widths, plus keyboard focus and reduced motion.
3. For media changes, verify embedded playback or new-tab navigation according to the example’s `playback` setting. Check the actual video, direct YouTube fallback, timestamps, portrait framing, credits, poster zoom, and Escape returning focus to the trigger. Check the direct links with JavaScript disabled. Confirm every manifest example appears under the right product and that catalog jump links and homepage selections land in the intended sections.
4. When changing inquiry links, confirm the form opens with the expected `audience` value and any product or package `interest`. After Keith configures both fields, use labeled test submissions across the audience and interest variants to verify the success screen, recorded tags, and delivery.

`src/data/inquiry.ts` centralizes the destination, optional prompts, audience mapping, and interest values. Check the hero, desktop and mobile navigation, product and package links, and shared project section with JavaScript disabled. Keith owns form configuration and delivery verification. The website can verify the link and its parameters. The submitted response verifies capture.

## Public release

The site soft-launched on November 12, 2026 at https://kproductions.net, with HTTPS and domain redirects verified. This dedicated repository is the canonical website source. The Tally inquiry form is connected and the owner confirmed notification delivery. See [launch progress](launch.md) for the release record. The Mansfield premiere route is now enabled with the updated Road to the Banquet and the completed Senior Tribute Reactions chapter. Keith authorized search indexing on December 13, 2026.

During the November 12, 2026 review, the owner confirmed that the final films are private or scheduled until the premiere. Their final URLs are already wired into the site. Recheck actual embedded playback after the videos are released and update this note when that check is complete. The viewer’s direct YouTube fallback is available during review.

- [ ] Review every route and every file copied from `public/`. Draft premiere stories are excluded from generated routes. Review the homepage teaser separately. Keep draft story routes out of the public build and confirm the exported media is suitable for publication.
- [ ] Verify the public navigation, canonical domain, and paths. Astro generates `sitemap-index.xml` and the numbered sitemap from published routes at build time. Check that the listed URLs match their canonical URLs, that `/404.html` stays out of the sitemap and carries `noindex`, and that `/robots.txt` allows crawling and points to the sitemap index.
- [ ] Use the dedicated `KProductionsNet/kproductions.net` GitHub repository. Source is at its root. Production masters and earlier references remain in D:/Repos/kproductions.
- [ ] Use the prepared `.github/workflows/deploy.yml` workflow. In repository Settings > Pages, choose GitHub Actions. Push a reviewed commit to main, then run Publish website from Actions. Deployments are manually triggered. The workflow installs and builds with Astro, uploads the static output, and deploys the Pages artifact.
- [ ] Verify domain ownership in GitHub. Check the authoritative DNS provider before changing records. If Namecheap is hosting DNS, follow its GitHub Pages setup for the apex records and the `www` CNAME. Preserve mail and domain-verification records. Enable HTTPS in Pages and confirm that `www.kproductions.net` redirects to `https://kproductions.net`.
- [ ] On the live domain, verify the homepage, a direct premiere URL, assets, video playback, and inbox delivery. Record the release commit and the deployment result. To roll back a broken site release, redeploy a known-good commit from the same release repository.
- [ ] On the indexing release, verify the live `robots.txt`, sitemap index, and listed pages. Submit `https://kproductions.net/sitemap-index.xml` in Google Search Console for the verified site and check its processing status.

Keep the Google Search Console ownership tag in the homepage `<head>`. It verifies the `https://kproductions.net/` URL-prefix property.

[Astro and GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) · [GitHub domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) · [Namecheap DNS setup](https://www.namecheap.com/support/knowledgebase/article.aspx/9645/2208/how-do-i-link-my-domain-to-github-pages/)

## Testimonial behavior checks

The homepage strip and Mansfield collection read `src/data/testimonials.ts`. The four-second interval runs when the strip is visible and eligible under the shared rotation rules. The Mansfield collection uses a native details element for additional quotes.

When changing this feature, check that the strip rotates while visible and idle, and that hover or focus holds the quote. Confirm names and years, the single collection link, and the no-JavaScript fallback. Check for layout jumps and horizontal overflow on mobile. Run `pnpm build` before review. Publishing remains a separate manual workflow.

## Hidden historical film sections

`showAdditionalExamples` in `src/data/films.ts` provides the default for secondary examples in Films and Spotlight layouts. A product-level `showAdditionalExamples` overrides that default. Keep the global setting false for older team films. Spotlight shows Hailey Nieratko alongside Sarah Jones in the catalog, and Spotlight Story shows Haley, Emma, and Aaron beneath Kalissa. The homepage limits both formats to their lead examples. Check that Films retains all six current Spotlight links and that hidden historical examples and their `data-music` metadata stay out of the build. Retired Season Stories live in `archivedSeasonStories`. Verify the shared logo-only Program Stinger link on the homepage, Films, and Mansfield story. The Scoreboard Intimidation sample uses dBtkULflfVo with an original K Productions music credit. Check rendered pages and the generated reference for stale soundtrack labels and the previous video ID after replacements.

## Generated website reference for agents

`pnpm build` builds Astro, then runs `pnpm content:export` (`python scripts/export-site-content.py`). Python 3.10+ is required; no Python packages are needed. The exporter parses all generated HTML routes with the standard library, including carousel panels and expandable sections. It preserves headings, lists, pricing/comparison tables, testimonials, image descriptions, actual inquiry URLs, film links, and supplied credits. It omits scripts, controls, duplicate mobile navigation, and empty player dialogs. It does not infer video or PDF contents, hidden catalog entries, draft stories, private plans, or live deployment status.

The matching outputs are `docs/website-content.md`, `public/website-content.md`, and `dist/website-content.md`. The last is written after Astro finishes so this release's pages and Markdown agree. Commit the docs and public copies with the content change. Never hand-edit generated copies. A page-only export can be repeated with `pnpm content:export` after a successful build, but a fresh `pnpm build` is the normal workflow. The source revision and content fingerprint help identify the input version; local uncommitted edits can be newer than the revision.

Verify that every built HTML route appears in the export, pricing and scope qualifiers survive, all active catalog and premiere film IDs appear, current role labels/attributions are retained, historical hidden examples stay out, and the docs/public/dist Markdown copies match. Public PDFs are listed but not transcribed. The exporter includes a clearly labeled editorial orientation; update that reading aid in the script if the business positioning changes materially. This adds a public reference file at `/website-content.md` on the next manual publication; it does not trigger deployment.

## December 16 analytics and structured data

`Analytics.astro` installs the owner-supplied Google Tag Manager container GTM-MHVX5PCK. Change its public ID only in `src/data/analytics.ts`. The standard head loader and body noscript fallback are rendered in production builds; the JavaScript loader is restricted to kproductions.net/www.kproductions.net so localhost review does not produce production JavaScript analytics traffic. The noscript fallback is part of the static production HTML. Development mode omits both snippets. No Cloudflare integration, duplicate gtag.js installation, or additional analytics provider is included. Configure the Google Analytics tag and trigger in this GTM container and publish the container, then verify data on the published site using Tag Assistant/Analytics. A GTM container ID alone does not prove a GA4 property is configured or receiving data. [Google container installation](https://support.google.com/tagmanager/answer/14847097) and [Analytics configuration](https://support.google.com/tagmanager/answer/9442095).

`BusinessSchema.astro` emits LocalBusiness JSON-LD from the established name, public contacts, Mansfield locality, and MA/RI service area. It invents no street address or opening hours. Full film previews emit VideoObject JSON-LD when `src/data/video-publication-dates.ts` has a verified first-publication timestamp for the YouTube upload. The record includes that timestamp as `uploadDate`, along with the title, thumbnail, watch URL, player URL, and publisher. A missing date suppresses the video record until the date is verified. Keep dates tied to the YouTube upload ID, since a replacement upload has its own date. Where We Begin and Kalissa currently have no verified public timestamp. [Google video metadata requirements](https://developers.google.com/search/docs/appearance/structured-data/video).

The approved acceptance record is in [dec16-punch-list.md](dec16-punch-list.md). Browser review screenshots and the local check script are ignored under `.tooling/dec16-review/` and `.tooling/dec16-punch-list-check.cjs`. Review the built site at 360/390/430px and complete Keith's real-device check before release. robots.txt and the sitemap configuration were left in place; the new page is discovered by the existing integration.

## Staging build flag

Deploy the same commit to the website and staging repositories. Set the GitHub Actions repository variable `SITE_ENV` to `staging` for `KProductionsNet/staging.kproductions.net` and `production` for `KProductionsNet/kproductions.net`. The shared Publish website workflow passes that variable to the build. An unset value builds production.

A staging build uses `https://staging.kproductions.net` for canonical and social URLs, emits `noindex, nofollow`, blocks crawling in `robots.txt`, and omits the sitemap and GTM. Inquiry links still use the existing Tally form and add `env=staging` alongside the existing audience and interest values. To capture that label in responses, add an `env` hidden field in Tally and verify a test submission there. The staging Markdown export goes to `dist/website-content.md` so it matches the staging pages and does not overwrite the production reference copies.

GitHub Pages repository settings own both custom domains. Keep CNAME files out of shared source. To review locally in PowerShell, set `$env:SITE_ENV = 'staging'` before `pnpm build`, then preview `dist`. For a production build, set `$env:SITE_ENV = 'production'` or remove the variable. Check the robots directive, robots.txt, canonical and Open Graph URLs, Tally parameters and absence of GTM in staging before deploying. Check the production equivalents before promoting the same commit.

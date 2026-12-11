# Phase 1 messaging and layout review

Prepared December 11, 2026. Status: approved by Keith, including the club-only section 2 revision.

Production design note from approval: emphasize **YOUR** and **FUTURE** as the conceptual and visual differentiators in the final college controls. The small preview buttons are not the production design.

This review turns the accepted business alignment and implementation plans into draft homepage, Clubs, and College Athletics copy and responsive layouts. The review files live outside Astro routes and `public/`; they are excluded from the website build.

## Open the drafts

- [Interactive layout review](review.html): choose the page and preview width, and read the numbered layout notes beside it.
- [Complete copy draft](copy.md): generated from the same source as the layouts.
- [Layout rationale and buyer paths](layout-notes.md): section order, responsive behavior, content mapping, and review criteria.
- Standalone layouts: [Homepage](home.html), [Clubs](clubs.html), [College Athletics](college.html).

The HTML can be opened directly from disk. For HTTP preview, serve the repository root with a local static server and open `/docs/phase-1/review.html`. Bind the server to `127.0.0.1`. Do not copy the review folder into `public/`.

## Edit and regenerate

`content.mjs` is the draft copy source. `build-review.mjs` composes the three layouts, review shell, and `copy.md` snapshot. `review-page.css` extends the existing site stylesheet for the draft; `review-shell.css` styles the separate review controls and annotations. `review-behavior.js` handles only local scene selection and the inquiry preview.

From the repository root:

```powershell
node docs/phase-1/build-review.mjs
```

Do not hand-edit the generated HTML or `copy.md`. Regenerate after changing the source. Existing media is referenced in place; no production master or internal proposal is copied into the review.

## Review boundaries

The homepage’s two scenes are composition placeholders using actual film and poster artwork. The prospective athlete/parent facility scene is to be created in Phase 2. Banquet imagery will be selected or created in that phase. Blue labels and numbered markers are review annotations, not proposed public copy.

Scene selectors demonstrate the two explanations. The disabled Pause control shows placement; automatic rotation, pause/play, reduced-motion handling, and the production slideshow belong to Phase 4. Without JavaScript both scene explanations remain readable.

Project actions open the local field preview. There is no form submission, Tally change, video embed, live-site edit, or publication in this phase. Film and catalog links use their actual external destinations so the evidence can be reviewed.

## Inputs and acceptance boundary

The controlling inputs are the accepted `KProductions website business alignment.md` and `KProductions website implementation plan.md` in `D:/Repos/kproductions`, including Keith’s December 11 revisions. The older site guides describe the existing public site. The draft implements the accepted changes as proposals for review, including:

- Primary club and college audience paths, with high school work retained and Senior Tribute marketed to high schools.
- Homepage section 2 is exclusively club sports; section 3 is the college visual. Keith’s preview revision removes the generic For Your Program introduction and duplicate college card.
- Both new filming and supplied material, scoped for each college project.
- Film/poster core offer, optional printing, and separately scoped facility/web/social adaptations.
- The compact homepage college feature and illustrative facility application.
- The exact approved compliance paragraph, flexible coverage wording, and Aaron’s Coach label.
- One coordinated future release, with indexing enabled and the sitemap submitted at publication. January outreach remains the schedule target; Phase 1 does not change crawl settings or promise search-engine processing dates.

The soundtrack wording follows the owner-confirmed original-music direction. The subscription-at-creation evidence and copyright records stay with the production material; the draft does not alter historical film credits or make a universal copyright-risk guarantee.

## Phase 1 review checklist

- [x] Draft shared positioning, page copy, calls to action, and metadata.
- [x] Draft the club and college page outlines with product-to-use explanations.
- [x] Prepare desktop and mobile layout treatments with numbered annotations.
- [x] Trace club-director and college-buyer journeys from homepage to proof and inquiry.
- [x] Keith approved wording, section hierarchy, and the proposed homepage sample curation.
- [x] The club-only section 2 revision is complete. Carry the YOUR/FUTURE emphasis into production design as Phase 2 and Phase 3 begin.

Verification results and screenshot links are recorded in [layout-notes.md](layout-notes.md). This phase does not approve or publish a release.

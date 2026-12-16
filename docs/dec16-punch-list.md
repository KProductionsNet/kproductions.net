# December 16 website punch-list implementation

Implemented in the canonical local checkout. This record does not assert publication. The owner supplied the punch list and confirmed: use the supplied Google Tag Manager container GTM-MHVX5PCK, use Tally to request calls, and use labeled placeholders for missing PDF/before assets.

## Acceptance results

| Check | Result |
| --- | --- |
| No “printing is priced” | Pass: absent from all built HTML |
| No “framing and installation” | Pass: absent from all built HTML |
| No “recruiting loop” | Pass: absent from all built HTML |
| No legacy/third-party music caveat | Pass: absent from all built HTML |
| Comprehensive list price $7,950 | Pass on both audience pages; founding price $5,950 |
| Banquet Cut $1,850 | Pass; first of four cards on both pages; interest=banquet-cut |
| Exact founding block | Pass on both audience pages, substituting college/club only |
| Compliance text | Pass: exact original paragraph once on College Athletics; no duplicates or irrelevant copies on other pages |
| Homepage guardrails | Pass: no hero price anchor, no Pause button, no Heroes’ Opening |
| Spotlight Stories homepage card | Pass: From $650 as explicitly directed |
| Season Story / Season End distinction | Pass: exact requested sentence on Films |
| College scoreboard example | Pass: new dBtkULflfVo video and exact requested subtitle |
| Stinger tiers | Pass: exact requested paragraph at /films/#program-stinger |
| Digital delivery / photo rights | Pass: exact approved sentences on home, audience pages, Films, and Posters |
| College delivery and three rooms | Pass: five delivery rows, three rooms in order; YOUR/FUTURE scenes preserved |
| Regional descriptions | Pass: approved MA/RI audience phrases; homepage title unchanged |
| JSON-LD | Pass: LocalBusiness and visible VideoObject metadata parse as JSON |
| Google Tag Manager | Pass: one GTM-MHVX5PCK head loader and noscript fallback per built route; correct production-host loader/dataLayer initialization; localhost JavaScript collection suppressed; public container endpoint HTTP 200. Test loader used a mock and sent no analytics events. |
| 360 / 390 / 430 / 1440px | Pass: no horizontal overflow on home, college, clubs, Films, or Posters; college assets and banquet overlays load in Chromium and WebKit |
| No-JavaScript paths | Pass: direct YouTube, Tally, phone and email links remain anchors |
| Media viewer | Pass: scoreboard uses correct ID; Escape closes and restores focus |

The page copy includes exact poster delivery and photo-rights sentences; packages have the requested revisions and remove included Pregame Hype shorts/additional interview. The Pilot value line is the owner-approved approximation, not an independent value calculation. The homepage Spotlight Stories card’s approved From $650 is intentionally separate from the $850 Player Spotlight Story menu item.

## Owner follow-up and publication

- Configure and publish the Google Analytics tag inside GTM-MHVX5PCK, if not already done, then verify reporting after website publication. The site installation is complete; account/container configuration and live receipt are not asserted.
- Supply the college one-page PDF; the current link targets a clearly labeled on-page pending notice.
- Supply approved before/source-photography comparison assets. The Posters page shows the real finished Mansfield artwork and a labeled missing-before panel.
- Review 360/390/430px scenes on the actual phone. Local checks used Chromium and WebKit at all three widths and do not replace that device check.
- Review, commit, push, and manually run Publish website. No Tally form internals, robots.txt, manual sitemap configuration, DNS, or external video settings were changed.

Live baseline checked during this task: Clubs and College Athletics returned HTTP 200 and still lacked Banquet Cut and digital-only wording. This is expected until the local revision is published.

## Structured-data scope

Upload dates, exact durations, a street address, and business opening hours were not supplied. They were not fabricated. VideoObject is valid Schema.org vocabulary but is not a claim that Google's video rich-result requirements have all been met.

Live December 14 baseline: homepage Spotlight Stories still showed From $850, the exact Season Story/Season End distinction was absent, and the college compliance block count was one. These differences are corrected locally. Live college layouts had no horizontal overflow at 360/390/430px.

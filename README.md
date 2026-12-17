# K Productions website

K Productions’ static Astro site showcases season films, movie posters, and premiere nights. The site soft-launched on November 12, 2026 at https://kproductions.net with a curated homepage, a complete [Films catalog](src/pages/films.astro), and a [Mansfield premiere story](src/content/premieres/mansfield-2026.md). The November 17, 2026 premiere story includes Road to the Banquet and Senior Tribute Reactions.

The canonical website repository is [KProductionsNet/kproductions.net](https://github.com/KProductionsNet/kproductions.net). Production masters and the earlier prototype live separately in D:/Repos/kproductions, whose remote is [KProductionsNet/kproductions](https://github.com/KProductionsNet/kproductions).

## Agent-readable website reference

[Website content and business reference](docs/website-content.md) contains the current built-page messaging, structure, audience positioning, prices, packages, portfolio links/credits, testimonials, and inquiry paths in one Markdown document. The website remains authoritative. This is a generated reading edition, not a separately maintained business plan or a claim about what is already deployed.

Run `pnpm build` to regenerate it after website edits. Exporting requires Python 3.10+ (standard library only), in addition to Node and pnpm. The same file is prepared at `public/website-content.md` and copied to the build, ready for `https://kproductions.net/website-content.md` after the normal release. Give agents that URL after publication or the local Markdown file immediately.

## Start here

| If you’re working on… | Read… |
| --- | --- |
| Copy, films, posters, premiere stories, or inquiries | [Content guide](docs/content-guide.md) |
| Page design, logo, typography, imagery, or motion | [Design guide](docs/design-guide.md) |
| Project structure, testing, GitHub Pages, or DNS | [Engineering and release guide](docs/maintenance.md) |
| An agent handoff | [Repository guidance](AGENTS.md) |

## Run locally

From the repository root (`D:/Repos/kproductions.net`), use Node 22.22.1 or later and pnpm. GitHub Actions uses Node 24 and pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Astro. Review `/`, `/clubs/`, `/college-athletics/`, `/films/`, `/posters/`, `/premieres/`, and the Mansfield story. To verify the static output, run `pnpm build`, then `pnpm preview` and use the URL it prints. Open an unknown URL to check the custom 404 response.

## Keep the guides current

The December market update has completed [Phase 1 messaging and layout approval](docs/phase-1/README.md) and Phase 4 homepage approval. Phase 5 Mansfield proof and shared inquiry improvements are implemented locally for review; see the [market update handoff](docs/market-update/README.md). The review artifacts remain outside the public website build.

Update the affected guide in the same change when you move content, add an editing workflow, revise an approved design pattern, or change the release process. Keep project status and launch requirements in the [release checklist](docs/maintenance.md#public-release).

For the division between the production and website repositories, see [repository ownership and update flow](docs/maintenance.md#repository-ownership-and-update-flow).

## Publishing

The GitHub Actions workflow is manually triggered. After a reviewed commit is pushed to main, open Actions, choose Publish website, and select Run workflow. See [launch progress](docs/launch.md) for account setup and launch status.

The [December 16 punch-list record](docs/dec16-punch-list.md) documents the current package, digital-poster, college-page, metadata, and analytics updates and owner-supplied placeholders.

## Git remotes

Use `git remote -v` before pushing to confirm that this checkout points to `https://github.com/KProductionsNet/kproductions.net.git`. The production checkout uses `https://github.com/KProductionsNet/kproductions.git`.

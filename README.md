# vnce

[![standard-readme compliant](https://img.shields.io/badge/readme%20style-standard-brightgreen.svg?style=flat-square)](https://github.com/RichardLitt/standard-readme)

Personal site and writing at vnce.eu, built with SvelteKit.

The landing page is a one-screen profile — projects, work, a contribution
heatmap — and `/writing` is a small blog whose posts are Markdown files in the
repository.

## Table of Contents

- [Background](#background)
- [Install](#install)
- [Usage](#usage)
- [Writing a post](#writing-a-post)
- [Maintainers](#maintainers)
- [Contributing](#contributing)
- [License](#license)

## Background

SvelteKit with `adapter-node`, Tailwind 4 and `mdsvex`, so the site is mostly
plain Svelte components plus Markdown. Nothing is fetched at request time
except the contribution graph, which is cached to disk.

Design choices worth knowing before editing:

- **Dark and light both work.** `mode-watcher` stores the choice and applies it
  before first paint.
- **The heatmap is cached.** `CACHE_DIR` holds the GitHub contribution response;
  without `GITHUB_TOKEN` the graph renders empty rather than failing the page.
- **Analytics are optional.** Umami is loaded only when `PUBLIC_UMAMI` is on.

## Install

```bash
bun install
cp .env.example .env    # GITHUB_TOKEN, CACHE_DIR, optional Umami settings
```

| Variable                  | Purpose                                     |
| ------------------------- | ------------------------------------------- |
| `CACHE_DIR`               | directory for the cached contribution graph |
| `GITHUB_USER`             | whose contributions to draw                 |
| `GITHUB_TOKEN`            | token used for the contribution query       |
| `PUBLIC_UMAMI`            | `true` enables the Umami script             |
| `PUBLIC_UMAMI_SCRIPT_URL` | Umami script URL                            |
| `PUBLIC_UMAMI_WEBSITE_ID` | Umami site id                               |

## Usage

```bash
bun run dev      # vite dev
bun run build    # production build (adapter-node)
bun run preview  # serve the build
bun run check    # svelte-check
bun run lint     # bun lint
bun run format   # bun fmt
```

## Writing a post

Add a `.md` file to `src/posts/`. Frontmatter drives the listing:

```markdown
---
title: hello, world
date: 2026-09-07
description: the first post
published: true
---

Body text, with the same syntax highlighting the rest of the site uses.
```

Unpublished posts (`published: false`) stay in the repository but are not
listed.

## Maintainers

- Tamás Vince ([@nemvince](https://github.com/nemvince))

## Contributing

Questions and bug reports go to the [issue
tracker](https://github.com/nemvince/vnce/issues). This is a personal site, so
pull requests are only likely to land for typos and broken links — an issue
first is the safer path.

## License

UNLICENSED — this repository carries no license file, so all rights are
reserved. © Tamás Vince.

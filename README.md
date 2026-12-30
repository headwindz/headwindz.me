# headwindz.me

Michael Zheng's personal blog and portfolio about frontend development, Web3, and software engineering.

Visit [headwindz.me](https://headwindz.me).

## Stack

- Next.js 16 App Router and React 19
- TypeScript and MDX, processed with Contentlayer2
- Tailwind CSS 4, configured in `css/tailwind.css`
- ESLint 9, Prettier 3, and pnpm
- Editable React demos compiled with esbuild, Mermaid diagrams, and local search

## Getting started

Use Node.js 20.9 or newer and install pnpm:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Development and build scripts use webpack and generate the demo runtime before starting Next.js.

Environment variables are optional for basic local development. For integrations, copy `.env.example` to `.env.local` and fill only the values you need. The example includes starter integrations that are not all enabled. Configure active services in `data/siteMetadata.js`; Umami uses `NEXT_UMAMI_ID`, which is absent from the example. Keep credentials out of version control.

## Commands

| Command                                          | Purpose                                                     |
| ------------------------------------------------ | ----------------------------------------------------------- |
| `pnpm dev`                                       | Generate the demo runtime and start development             |
| `pnpm start`                                     | Also start development                                      |
| `pnpm build`                                     | Generate the runtime, build Next.js, and generate RSS feeds |
| `pnpm serve`                                     | Serve a completed production build                          |
| `pnpm lint`                                      | Lint the paths configured in `package.json`                 |
| `pnpm analyze`                                   | Build with the bundle analyzer enabled                      |
| `pnpm exec prettier --check README.md AGENTS.md` | Check documentation formatting                              |

## Project structure

| Path                                             | Contents                                    |
| ------------------------------------------------ | ------------------------------------------- |
| `app/`                                           | Routes, layouts, metadata, and API handlers |
| `components/`                                    | Shared UI, MDX components, and demo editor  |
| `data/blog/`, `data/authors/`                    | MDX posts and author profiles               |
| `data/siteMetadata.js`                           | Site identity, analytics, and search        |
| `data/projectsData.ts`, `data/headerNavLinks.ts` | Projects and navigation                     |
| `layouts/`                                       | Post, list, and author layouts              |
| `demos/`                                         | Interactive examples referenced by posts    |
| `lib/`                                           | MDX plugins and generated demo runtime      |
| `css/`                                           | Tailwind theme and syntax highlighting      |
| `public/static/`                                 | Images and blog assets                      |
| `scripts/`                                       | Demo runtime and RSS generation             |

## Languages

English uses the original URLs. Simplified Chinese uses the same paths under `/zh-CN`, such as `/zh-CN/projects`. Keep the older `/zh` redirects intact. The language menu preserves the page, query string and URL fragment.

- Edit shared interface text in `data/i18n/index.ts`. The same directory groups project descriptions, search labels, preview copy and AI resource messages by feature.
- Keep English posts in `data/blog/`. Add the Chinese edition at the same relative path in `data/zh-CN/` with a translated `title`, `summary` and MDX body. Translate the complete article, preserving the original heading hierarchy, examples, tables, diagrams, links and demo references.
- Both editions use the English post's slug, dates, tags, visibility and featured status. A missing translation falls back to English. The Chinese search index at `/zh-CN/search.json` uses the same collection as the Chinese blog.
- Edit the profile in `data/authors/default.mdx` and `data/authors/zh-CN.mdx`. Check both languages with `pnpm dev`.

## Writing a post

Create `data/blog/my-post.mdx` for `/blog/my-post`. Keep categories as directories. For example, `data/blog/cheatsheet/my-post.mdx` maps to `/blog/cheatsheet/my-post`.

```mdx
---
title: 'My post'
date: '2026-11-08'
tags: ['frontend']
summary: 'A concise description of the post.'
---

## Getting started

Write the post here.
```

Only `title` and `date` are required by the schema; include tags and a summary for useful listings and metadata. Optional fields include `lastmod`, `reviewed`, `archived`, `draft`, `images`, `authors`, `layout`, `bibliography`, and `canonicalUrl`. See `contentlayer.config.ts` for the schema and processing pipeline.

Set `archived: true` to move a published post from the homepage and main blog listing to `/blog/archive`. Its URL stays the same. Archived posts remain searchable and are excluded from topic pages and tag counts. Remove the field to restore the post.

Preview posts with `pnpm dev`. Set `draft: true` in frontmatter while writing, then remove it or set it to `false` when the post is ready to publish.

Set `featured: true` on a published, unarchived post to show it on the homepage. Featured posts appear newest first. Each needs an interactive preview in `components/demos/<slug>/`. Register the component under the post’s slug in `components/ArticlePreview.tsx`. The homepage build fails if a featured post has no registered preview.

Set `hot: true` independently to display the Hot badge in article listings.

Use kebab-case filenames, concise sentences, and sentence case headings, preserving proper names and acronyms. Register shared MDX components in `components/MDXComponents.tsx`. Contentlayer generates post data, tag counts, and the local search index.

## Configuration

Update `data/siteMetadata.js` to change the site title, URL, social links, theme, analytics, or search settings. Update `data/projectsData.ts` for project entries and `data/headerNavLinks.ts` for navigation.

Update `next.config.js` when changing image domains, redirects, or the Content Security Policy. Styling is configured in `css/tailwind.css`.

Permanent redirects in `next.config.js` send legacy `/zh` URLs to the same path without the locale prefix. The former `/zh/search.json` endpoint redirects to the English search index.

## Adding an interactive demo

Create a self-contained TSX file such as `demos/my-topic/example.tsx` with a component named `App`. Reference it from its own paragraph in MDX:

```md
[Try the example](demo://my-topic/example.tsx)
```

`lib/remark-demo.mjs` converts the link into `LiveDemo`. Demo paths must match `topic/example.tsx`, using lowercase letters, numbers, and hyphens. The preview compiler allows imports only from `react`, `react-dom/client`, and `react/jsx-runtime`; local modules and other packages are unavailable. The iframe has a small built-in stylesheet, not the site's full Tailwind styles.

The editor sends code to `POST /api/demo-preview`, which runs esbuild on the server. Keep the named `App` component because the compiler appends the mount call. Restart development after changing the runtime generator or its dependencies.

## Validation and deployment

For application changes, run `pnpm lint`, `pnpm build`, and `pnpm exec tsc --noEmit`. The build generates the Contentlayer and Next.js types used by the standalone type check. Check affected routes with `pnpm dev`. Builds use `next/font/google` for Space Grotesk and Instrument Serif and need access to Google's font service. There is no dedicated test script.

Deploy with a Next.js-compatible Node.js runtime. Although `next.config.js` supports `EXPORT`, live demo previews require the Node.js API handler and cannot run on static-only hosting. `BASE_PATH` and `UNOPTIMIZED` are also supported flags; the editor currently uses an absolute `/api/demo-preview` URL, so verify it before deploying under a subpath.

The root document and default metadata live in `app/[lang]/layout.tsx`. Routes can define their own metadata using `app/seo.tsx`. Sitemap and robots routes live in `app/`. `scripts/postbuild.mjs` generates RSS feeds after the production build.

## Attribution

Based on [tailwind-nextjs-starter-blog](https://github.com/timlrx/tailwind-nextjs-starter-blog). See [LICENSE](./LICENSE).

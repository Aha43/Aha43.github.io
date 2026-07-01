# Working on this blog with Claude

This is a bilingual (English + Norwegian) blog about AI, built with **Astro** and published to
**GitHub Pages**. Posts are written by chatting with Claude in this folder. This file is the
operating manual — read it before drafting, publishing, or changing the site.

(`CLAUDE.md` is a symlink to this file.)

## The core rule: every post exists in BOTH languages

- English post: `src/content/blog/en/<slug>.md`
- Norwegian post: `src/content/blog/no/<slug>.md`
- The two files **share the same `<slug>`** — that is what links them together and powers the
  language switcher. Never let one language get a slug the other doesn't have.
- English is the default language (served at the root, e.g. `/blog/<slug>/`). Norwegian lives
  under `/no/` (e.g. `/no/blog/<slug>/`).

## Frontmatter

```yaml
---
title: 'Post title'
description: 'One or two sentences. Used on the home list, meta tags, and social previews.'
pubDate: 2026-07-01
updatedDate: 2026-07-05   # optional
draft: false              # true = hidden from the built site + feeds, visible in `npm run dev`
heroImage: '../../../assets/some-image.jpg'  # optional
---
```

## Writing a new post (the normal flow)

1. Pick a slug (kebab-case, e.g. `agents-are-not-magic`).
2. Create **both** files: `src/content/blog/en/<slug>.md` and `src/content/blog/no/<slug>.md`,
   both with `draft: true` while working.
3. Write one language fully, then produce a faithful translation for the other. Keep them in
   sync — if you edit one later, update the other.
4. Preview: `npm run dev` → http://localhost:4321 (drafts are visible here).
5. Publish: set `draft: false` in **both** files, commit, and push to `main`.
   GitHub Actions builds and deploys automatically (usually live in ~1–2 minutes).

### Notes-to-post
If Arne pastes rough notes or bullets, expand them into a full draft in his voice, then produce
the other language. Confirm tone/claims before publishing.

## Syndication (write once, syndicate everywhere)

When a post is published, also create `syndication/<slug>.md` with platform-specific short
versions, each linking back to the canonical post. See `syndication/hello-world.md` for the
template. Defaults (not rules — pick per post):

- **LinkedIn** — English, hook-first, 1–3 short paragraphs, a few hashtags. Links to the root
  (English) post: `https://aha43.github.io/blog/<slug>/`
- **Twitter** — English, single tweet or a short thread. Same canonical link.
- **Facebook** — Norwegian, warmer/personal tone (family & personal reach). Links to the
  Norwegian post: `https://aha43.github.io/no/blog/<slug>/`

These files are records for copy-pasting; they are **not** built into the site. Arne pastes
them into each platform himself (no auto-posting).

## Commands

- `npm run dev` — local preview at http://localhost:4321 (shows drafts)
- `npm run build` — production build into `dist/` (excludes drafts)
- `npm run preview` — serve the production build locally

## Where things live

- Site title / author / descriptions: `src/consts.ts`
- UI strings + all routing/i18n helpers: `src/i18n.ts`
- Theme / colors / dark mode: `src/styles/global.css`
- Layout + components: `src/layouts/`, `src/components/`
- Deploy workflow: `.github/workflows/deploy.yml`
- Live site: https://aha43.github.io

## Conventions

- Keep the design as-is unless asked; Arne relies on Claude for all CSS/design.
- Don't commit or push unless asked. When asked to publish, commit both language files (and any
  syndication file) together with a clear message.

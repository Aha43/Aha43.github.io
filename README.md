# Aha — a bilingual blog about AI

Long-form notes and opinions on AI, in **English and Norwegian**. Built with
[Astro](https://astro.build), published to GitHub Pages, and written by chatting with Claude in
this folder.

**Live site:** https://aha43.github.io

## How it works

- Every post exists in both languages: `src/content/blog/en/<slug>.md` and
  `src/content/blog/no/<slug>.md`, sharing the same slug.
- English serves from the root; Norwegian lives under `/no/`.
- Pushing to `main` triggers a GitHub Actions build that deploys to GitHub Pages.
- Each published post gets short social versions in `syndication/<slug>.md` (LinkedIn, Twitter,
  Facebook) that link back to the canonical post — copy-pasted manually.

The full authoring and publishing workflow lives in [`AGENTS.md`](./AGENTS.md)
(also available as `CLAUDE.md`).

## Develop

```sh
npm install
npm run dev      # http://localhost:4321 (shows drafts)
npm run build    # production build into dist/ (excludes drafts)
npm run preview  # serve the production build
```

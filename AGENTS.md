# Agent notes

This site is drawn by the shared theme, `../../liliumapps/lilium-web` (read
its README.md). Here you change configuration and content, never layout or CSS.

- **Build and check:** `npm install`, then `npm run check`. It builds into
  `dist/` and checks links, anchors, canonicals, and the sitemap. It must pass.
  `npm run dev` serves the site at http://localhost:4321.
- **Add an article:** write `src/content/blog/<slug>.md`:

  ```yaml
  ---
  title: Short and specific
  summary: One or two sentences for the list, the meta description, and feeds.
  date: 2026-12-15
  groups: [tips]          # from `groups` in site.config.ts; the first is its main one
  ---
  ```

  The file name is the URL (`/blog/<slug>/`). Use a slug that isn't a group
  name. A tip that is also news goes in both groups (`groups: [tips, news]`);
  it's still one page. Quote any frontmatter value that contains `: `.
- **Release notes:** an article in `releases`. Write them from the app's
  `CHANGELOG.md`, or import them with
  `node ../../liliumapps/lilium-web/scripts/changelog-to-posts.mjs <CHANGELOG.md> src/content/blog --app <Name> --prefix <slug>`.
- **Say only what the app does.** Take facts from the app, its changelog, or
  this site's existing pages; don't invent features or numbers.
- **The home page** is `src/pages/index.astro`. Its words are in
  `src/data/content.ts`, which llms.txt also uses.
- **The privacy policy** is `src/content/pages/privacy.md` at `/privacy/`.
  Google Play links to that URL, so keep it. Update `updated:` whenever the
  policy changes.
- **The brand colour** is `brand.seed` in `site.config.ts`; the whole palette,
  light and dark, comes from it.
- Pushing `main` deploys to GitHub Pages. Pushing needs approval.

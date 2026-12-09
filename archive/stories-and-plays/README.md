# Archived: stories and plays

Taken off the live site on 2026-12-03 so the site can focus on tees. Nothing was deleted.

The folders mirror where each file lived in the project, so restoring is a move back:

- `src/content/` (stories + plays markdown) and `src/content.config.ts` → back to `src/`
- `src/pages/stories/`, `src/pages/plays/` → back to `src/pages/`
- `src/lib/reading.ts` → back to `src/lib/`
- `public/images/<story>/` → back to `public/images/`
- `src/pages/index.astro` and `src/pages/about.astro` are the old stories-first home and About pages, for reference.

Then add Stories and Plays back to the nav and footer in `src/layouts/Base.astro`.

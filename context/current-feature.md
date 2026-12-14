# Current Feature

## Dashboard UI Phase 1

Phase 1 of 3 for the dashboard UI layout: set up shadcn/ui, the `/dashboard` route, the main layout with dark mode, and the top bar. The sidebar and main area are placeholders for now.

## Status

Completed

# Goals

<!-- Goals and requirements -->

## Notes

<!-- Any extra notes -->

## History

<!-- Keep this updated. Earliest to latest -->

- **2026-12-11: Initial Next.js setup.** Scaffolded with Create Next App (Next.js 16.5.1, React 19.3.1, TypeScript, Tailwind CSS v4, ESLint). Removed the boilerplate: deleted the default SVGs in `public/`, reduced `globals.css` to `@import "tailwindcss"` and replaced the home page with a placeholder `<h1>Devstash</h1>`. Added `CLAUDE.md` and the `context/` files.
- **2026-12-14: Mock data.** Added `src/lib/mock-data.ts` with the current user, item types, collections and items for the dashboard UI until the database is in place.
- **2026-12-14: Dashboard UI Phase 1.** Initialised shadcn/ui (base-nova style, `button` and `input` components). Added the `/dashboard` route with a layout of a placeholder sidebar, a top bar (search with ⌘K hint and a "New item" button, display only) and a placeholder main area. Dark mode is on by default, the theme fonts use Geist, and the site title is now DevStash.
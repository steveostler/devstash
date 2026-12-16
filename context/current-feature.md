# Current Feature

## Seed Data

Create a seed script (`prisma/seed.ts`) that populates the database with the system item types plus a demo user, collections and items for development and demos. See `context/features/seed-spec.md` for the full spec.

## Status

Completed

# Goals

- Seed the 7 system item types (snippet, prompt, command, note, file, image, link) with their Lucide icon names and colours, all with `isSystem: true`
- Seed a demo user: `demo@devstash.io`, "Demo User", password `12345678` hashed with bcryptjs (12 rounds), `isPro: false`, `emailVerified` set to the current date
- Seed 5 collections for the demo user, with their descriptions and items:
  - **React Patterns:** 3 TypeScript snippets (custom hooks, component patterns, utility functions)
  - **AI Workflows:** 3 prompts (code review, documentation generation, refactoring assistance)
  - **DevOps:** 1 snippet (Docker / CI/CD config), 1 command (deployment script), 2 links (real documentation URLs)
  - **Terminal Commands:** 4 commands (git, Docker, process management, package manager utilities)
  - **Design Resources:** 4 links (real URLs: CSS/Tailwind references, component libraries, design systems, icon libraries)
- Configure the seed command in `prisma.config.ts` (`migrations.seed`) and run it with `npx prisma db seed`

## Notes

- Install `bcryptjs` for password hashing.
- Prisma 7 no longer runs the seed automatically after `migrate dev` or `migrate reset`; run `npx prisma db seed` explicitly.
- Take each type's slug (`snippets`, `prompts`, ...), `contentType` and `requiresPro` (file and image) from `SYSTEM_ITEM_TYPES` in `context/project-overview.md`.
- The seed must be safe to run more than once. The database's user-and-slug uniqueness rule does not apply to system types (their `userId` is null), so look up existing system types by slug rather than relying on that rule.
- Seed data only: no schema changes or migrations.

## History

<!-- Keep this updated. Earliest to latest -->

- **2026-12-11: Initial Next.js setup.** Scaffolded with Create Next App (Next.js 16.5.1, React 19.3.1, TypeScript, Tailwind CSS v4, ESLint). Removed the boilerplate: deleted the default SVGs in `public/`, reduced `globals.css` to `@import "tailwindcss"` and replaced the home page with a placeholder `<h1>Devstash</h1>`. Added `CLAUDE.md` and the `context/` files.
- **2026-12-14: Mock data.** Added `src/lib/mock-data.ts` with the current user, item types, collections and items for the dashboard UI until the database is in place.
- **2026-12-14: Dashboard UI Phase 1.** Initialised shadcn/ui (base-nova style, `button` and `input` components). Added the `/dashboard` route with a layout of a placeholder sidebar, a top bar (search with ⌘K hint and a "New item" button, display only) and a placeholder main area. Dark mode is on by default, the theme fonts use Geist, and the site title is now DevStash.
- **2026-12-14: Dashboard UI Phase 2.** Replaced the placeholder with a shadcn/ui sidebar (`AppSidebar`). It lists the item types (coloured icon, item count, PRO badge on Pro types for free users) linking to `/items/[type]`, favourite collections, the 4 most recently updated non-favourite collections with a "View all collections" link, and a user area with avatar, name, email and a settings link. Collection dots use the colour of the type they hold most of. A toggle in the top bar opens and closes the sidebar on desktop; on mobile it is always a slide-out drawer that closes on navigation. Type colours are Tailwind theme tokens in `globals.css`, mapped to icons and classes in `src/lib/item-type-styles.ts`. The generated `use-mobile` hook was rewritten with `useSyncExternalStore` to pass lint.
- **2026-12-14: Dashboard UI Phase 3.** Replaced the main area placeholder with the dashboard content: a welcome header, 4 stats cards (items, collections, favourite items, favourite collections), the 6 most recently updated collections, pinned items and the 10 most recently used items. Collection cards (`CollectionCard`) are tinted by their dominant item type and show a favourite star, description, a type breakdown bar, per-type counts and the last updated time. Item cards (`ItemCard`) have a coloured left border, type icon, tags, type name and last used time. Relative times render in a client `RelativeTime` component (absolute date on the server) so the page stays statically prerendered with `cacheComponents`. Added card and border classes per type to `src/lib/item-type-styles.ts`.
- **2026-12-16: Neon PostgreSQL + Prisma setup.** Installed Prisma 7.10.1 (pinned to v7) with `@prisma/adapter-neon`, `dotenv` and `tsx`. Added `prisma/schema.prisma` with the NextAuth models (Account, Session, VerificationToken) and the DevStash domain models (ItemType, Item, Collection, ItemCollection, Tag), with indexes and cascade deletes. `prisma.config.ts` loads `.env` and uses the direct `DIRECT_URL` for migrations; `src/lib/prisma.ts` is a client singleton using the pooled `DATABASE_URL`. The client is generated to `src/generated/prisma` (git-ignored, regenerated on `postinstall`). Created and applied the `init` migration on the Neon development branch. Added `.env.example` and `scripts/test-db.ts` (`npm run db:test`) to check the connection, tables and row counts.
- **2026-12-16: Seed data.** Added `prisma/seed.ts` (run with `npx prisma db seed`, configured in `prisma.config.ts`) with its data in `prisma/seed-data.ts`. It seeds the 7 system item types from `SYSTEM_ITEM_TYPES` in the new `src/lib/item-types.ts`, a demo user (`demo@devstash.io`, password hashed with bcryptjs, 12 rounds) and 5 collections with 18 items (snippets, prompts, commands and links with real URLs). The seed is safe to re-run: system types are matched by slug, the demo user by email, and the demo user's items and collections are recreated on each run. `scripts/test-db.ts` now also displays the system item types and the demo user's collections and items.
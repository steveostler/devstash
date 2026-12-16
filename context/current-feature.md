# Current Feature

## Neon PostgreSQL + Prisma Setup

Set up Prisma 7 ORM with a Neon serverless PostgreSQL database. See `context/features/database-spec.md` for the full spec.

## Status

Completed

# Goals

- Install and configure Prisma 7 with Neon PostgreSQL (serverless) using `@prisma/adapter-neon`
- Create the initial schema from the data models in `context/project-overview.md` (this will evolve)
- Include the NextAuth models (Account, Session, VerificationToken)
- Add appropriate indexes and cascade deletes
- Add `prisma.config.ts` and the Prisma client singleton in `src/lib/prisma.ts`
- Create and run the initial migration against the development branch

## Notes

- Use Prisma 7, which has breaking changes. Read the full upgrade guide first: https://www.prisma.io/docs/orm/more/upgrade-guides/upgrading-versions/upgrading-to-prisma-7
- Setup guide: https://www.prisma.io/docs/getting-started/prisma-orm/quickstart/prisma-postgres
- `DATABASE_URL` points to the Neon development branch; a separate production branch will be used later.
- ALWAYS create migrations (`prisma migrate dev`). Never use `prisma db push` unless explicitly told to.
- Follow the database standards in `context/coding-standards.md`.

## History

<!-- Keep this updated. Earliest to latest -->

- **2026-12-11: Initial Next.js setup.** Scaffolded with Create Next App (Next.js 16.5.1, React 19.3.1, TypeScript, Tailwind CSS v4, ESLint). Removed the boilerplate: deleted the default SVGs in `public/`, reduced `globals.css` to `@import "tailwindcss"` and replaced the home page with a placeholder `<h1>Devstash</h1>`. Added `CLAUDE.md` and the `context/` files.
- **2026-12-14: Mock data.** Added `src/lib/mock-data.ts` with the current user, item types, collections and items for the dashboard UI until the database is in place.
- **2026-12-14: Dashboard UI Phase 1.** Initialised shadcn/ui (base-nova style, `button` and `input` components). Added the `/dashboard` route with a layout of a placeholder sidebar, a top bar (search with ⌘K hint and a "New item" button, display only) and a placeholder main area. Dark mode is on by default, the theme fonts use Geist, and the site title is now DevStash.
- **2026-12-14: Dashboard UI Phase 2.** Replaced the placeholder with a shadcn/ui sidebar (`AppSidebar`). It lists the item types (coloured icon, item count, PRO badge on Pro types for free users) linking to `/items/[type]`, favourite collections, the 4 most recently updated non-favourite collections with a "View all collections" link, and a user area with avatar, name, email and a settings link. Collection dots use the colour of the type they hold most of. A toggle in the top bar opens and closes the sidebar on desktop; on mobile it is always a slide-out drawer that closes on navigation. Type colours are Tailwind theme tokens in `globals.css`, mapped to icons and classes in `src/lib/item-type-styles.ts`. The generated `use-mobile` hook was rewritten with `useSyncExternalStore` to pass lint.
- **2026-12-14: Dashboard UI Phase 3.** Replaced the main area placeholder with the dashboard content: a welcome header, 4 stats cards (items, collections, favourite items, favourite collections), the 6 most recently updated collections, pinned items and the 10 most recently used items. Collection cards (`CollectionCard`) are tinted by their dominant item type and show a favourite star, description, a type breakdown bar, per-type counts and the last updated time. Item cards (`ItemCard`) have a coloured left border, type icon, tags, type name and last used time. Relative times render in a client `RelativeTime` component (absolute date on the server) so the page stays statically prerendered with `cacheComponents`. Added card and border classes per type to `src/lib/item-type-styles.ts`.
- **2026-12-16: Neon PostgreSQL + Prisma setup.** Installed Prisma 7.10.1 (pinned to v7) with `@prisma/adapter-neon`, `dotenv` and `tsx`. Added `prisma/schema.prisma` with the NextAuth models (Account, Session, VerificationToken) and the DevStash domain models (ItemType, Item, Collection, ItemCollection, Tag), with indexes and cascade deletes. `prisma.config.ts` loads `.env` and uses the direct `DIRECT_URL` for migrations; `src/lib/prisma.ts` is a client singleton using the pooled `DATABASE_URL`. The client is generated to `src/generated/prisma` (git-ignored, regenerated on `postinstall`). Created and applied the `init` migration on the Neon development branch. Added `.env.example` and `scripts/test-db.ts` (`npm run db:test`) to check the connection, tables and row counts.
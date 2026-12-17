# Current Feature

## Stats & Sidebar

Show the dashboard stats from the database instead of `src/lib/mock-data.ts`, and load the sidebar's system item types and collections from the database. Keep the current design. See `context/features/stats-sidebar-spec.md` for the full spec.

## Status

In Progress

# Goals

- Display stats from database data, keeping the current design/layout
- Display the system item types in the sidebar with their icons, linking to `/items/[typename]`
- Show the user's real collections in the sidebar, with a "View all collections" link under the list that goes to `/collections`
- Keep the star icons for favourite collections; recent collections show a coloured circle based on the most-used item type in that collection
- Add the database functions to `src/lib/db/items.ts`, using `src/lib/db/collections.ts` for reference

## Notes

- `src/lib/db/items.ts` already exists (from Dashboard Items), so the new functions go alongside the existing ones.
- References: `src/lib/db/collections.ts`.

## History

<!-- Keep this updated. Earliest to latest -->

- **2026-12-11: Initial Next.js setup.** Scaffolded with Create Next App (Next.js 16.5.1, React 19.3.1, TypeScript, Tailwind CSS v4, ESLint). Removed the boilerplate: deleted the default SVGs in `public/`, reduced `globals.css` to `@import "tailwindcss"` and replaced the home page with a placeholder `<h1>Devstash</h1>`. Added `CLAUDE.md` and the `context/` files.
- **2026-12-14: Mock data.** Added `src/lib/mock-data.ts` with the current user, item types, collections and items for the dashboard UI until the database is in place.
- **2026-12-14: Dashboard UI Phase 1.** Initialised shadcn/ui (base-nova style, `button` and `input` components). Added the `/dashboard` route with a layout of a placeholder sidebar, a top bar (search with ⌘K hint and a "New item" button, display only) and a placeholder main area. Dark mode is on by default, the theme fonts use Geist, and the site title is now DevStash.
- **2026-12-14: Dashboard UI Phase 2.** Replaced the placeholder with a shadcn/ui sidebar (`AppSidebar`). It lists the item types (coloured icon, item count, PRO badge on Pro types for free users) linking to `/items/[type]`, favourite collections, the 4 most recently updated non-favourite collections with a "View all collections" link, and a user area with avatar, name, email and a settings link. Collection dots use the colour of the type they hold most of. A toggle in the top bar opens and closes the sidebar on desktop; on mobile it is always a slide-out drawer that closes on navigation. Type colours are Tailwind theme tokens in `globals.css`, mapped to icons and classes in `src/lib/item-type-styles.ts`. The generated `use-mobile` hook was rewritten with `useSyncExternalStore` to pass lint.
- **2026-12-14: Dashboard UI Phase 3.** Replaced the main area placeholder with the dashboard content: a welcome header, 4 stats cards (items, collections, favourite items, favourite collections), the 6 most recently updated collections, pinned items and the 10 most recently used items. Collection cards (`CollectionCard`) are tinted by their dominant item type and show a favourite star, description, a type breakdown bar, per-type counts and the last updated time. Item cards (`ItemCard`) have a coloured left border, type icon, tags, type name and last used time. Relative times render in a client `RelativeTime` component (absolute date on the server) so the page stays statically prerendered with `cacheComponents`. Added card and border classes per type to `src/lib/item-type-styles.ts`.
- **2026-12-16: Neon PostgreSQL + Prisma setup.** Installed Prisma 7.10.1 (pinned to v7) with `@prisma/adapter-neon`, `dotenv` and `tsx`. Added `prisma/schema.prisma` with the NextAuth models (Account, Session, VerificationToken) and the DevStash domain models (ItemType, Item, Collection, ItemCollection, Tag), with indexes and cascade deletes. `prisma.config.ts` loads `.env` and uses the direct `DIRECT_URL` for migrations; `src/lib/prisma.ts` is a client singleton using the pooled `DATABASE_URL`. The client is generated to `src/generated/prisma` (git-ignored, regenerated on `postinstall`). Created and applied the `init` migration on the Neon development branch. Added `.env.example` and `scripts/test-db.ts` (`npm run db:test`) to check the connection, tables and row counts.
- **2026-12-16: Seed data.** Added `prisma/seed.ts` (run with `npx prisma db seed`, configured in `prisma.config.ts`) with its data in `prisma/seed-data.ts`. It seeds the 7 system item types from `SYSTEM_ITEM_TYPES` in the new `src/lib/item-types.ts`, a demo user (`demo@devstash.io`, password hashed with bcryptjs, 12 rounds) and 5 collections with 18 items (snippets, prompts, commands and links with real URLs). The seed is safe to re-run: system types are matched by slug, the demo user by email, and the demo user's items and collections are recreated on each run. `scripts/test-db.ts` now also displays the system item types and the demo user's collections and items.
- **2026-12-16: Dashboard collections.** The dashboard's recent collections, collection stats and header now come from the database through `src/lib/db/collections.ts` (`getRecentCollections`, `getCollectionStats`), with types in `src/types/collections.ts`. Until auth is in place, `getCurrentUserId` in `src/lib/db/users.ts` returns the seeded demo user. The database-backed section renders inside `Suspense` with a `DashboardOverviewSkeleton` fallback, so `/dashboard` is partially prerendered. Collection cards keep their design (tint and border from the dominant item type, type icons with counts). Item stats, pinned items and recent items still use mock data.
- **2026-12-16: Dashboard items.** Pinned items, recent items and the item stats now come from the database through `src/lib/db/items.ts` (`getPinnedItems`, `getRecentItems`, `getItemStats`), with types in `src/types/items.ts`. Recent items are ordered by `lastUsedAt` (never-used items last), then `updatedAt`. `ItemCard` takes a single `ItemSummary` that carries its type, and the pinned section is hidden when nothing is pinned. All dashboard data loads in one `Suspense` boundary, and the skeleton gained item rows. The seed now gives every demo item tags (shared per user via `connectOrCreate`, cleared on each run) and pins 3 items. Only the welcome name and the sidebar still use mock data.

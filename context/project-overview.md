# 🗃️ DevStash — Project Overview

> **One fast, searchable, AI-enhanced hub for all your developer knowledge and resources.**

---

## 📑 Contents

1. [Problem](#-problem)
2. [Target Users](#-target-users)
3. [Features](#-features)
4. [Data Model](#-data-model)
5. [Tech Stack](#-tech-stack)
6. [Architecture](#-architecture)
7. [Routes & Project Structure](#-routes--project-structure)
8. [Monetization](#-monetization)
9. [UI / UX](#-ui--ux)
10. [Environment Variables](#-environment-variables)
11. [Development Rules](#-development-rules)
12. [Suggested Roadmap](#-suggested-roadmap)
13. [Open Questions & Review Notes](#-open-questions--review-notes)
14. [Reference Links](#-reference-links)
15. [Screenshots](#-screenshots)

---

## 🧩 Problem

Developers keep their essentials scattered across many tools:

| What                | Where it usually lives      |
| ------------------- | --------------------------- |
| Code snippets       | VS Code, Notion             |
| AI prompts          | Old chat threads            |
| Context files       | Buried inside projects      |
| Useful links        | Browser bookmarks           |
| Docs                | Random folders              |
| Commands            | Loose `.txt` files          |
| Project templates   | GitHub Gists                |
| Terminal commands   | Bash history                |

**Result:** constant context switching, lost knowledge and inconsistent workflows.

**DevStash** brings all of it into **one** fast, searchable, AI-enhanced hub.

---

## 👥 Target Users

| Persona                         | Primary need                                                  |
| ------------------------------- | ------------------------------------------------------------- |
| 🧑‍💻 **Everyday Developer**        | Quickly grab snippets, prompts, commands and links            |
| 🤖 **AI-first Developer**         | Save prompts, context files, workflows and system messages    |
| 🎓 **Content Creator / Educator** | Store code blocks, explanations and course notes              |
| 🏗️ **Full-stack Builder**         | Collect patterns, boilerplates and API examples               |

---

## ✨ Features

### A. Items & Item Types

Every item has a **type**. DevStash ships with fixed **system types** (cannot be edited or deleted). Users will be able to create **custom types** later (Pro).

| Type       | Content kind | Plan     | Route              |
| ---------- | ------------ | -------- | ------------------ |
| Snippet    | Text         | Free     | `/items/snippets`  |
| Prompt     | Text         | Free     | `/items/prompts`   |
| Note       | Text         | Free     | `/items/notes`     |
| Command    | Text         | Free     | `/items/commands`  |
| Link       | URL          | Free     | `/items/links`     |
| File       | File         | **Pro**  | `/items/files`     |
| Image      | File         | **Pro**  | `/items/images`    |

- **Text** types use a Markdown editor (with syntax highlighting for code).
- **URL** types store a link plus optional description.
- **File** types upload to Cloudflare R2.
- Items open and are created in a **quick-access drawer**, so the user never loses their place.

### B. Collections

- Users create collections that can hold items of **any** type.
- An item can belong to **many** collections (e.g. a React snippet in both *React Patterns* and *Interview Prep*).
- Users can see which collections an item belongs to, and add/remove it from several at once.

Example collections:

| Collection       | Typical contents  |
| ---------------- | ----------------- |
| React Patterns   | Snippets, notes   |
| Context Files    | Files             |
| Python Snippets  | Snippets          |

### C. Search

Search across **titles, content, tags and types**.

- **Free:** basic search (title / tag / type filtering + simple text match).
- **Pro (optional later):** full-text ranking via PostgreSQL `tsvector`, fuzzy matching via `pg_trgm`.
- Global shortcut: <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>K</kbd> command palette.

### D. Authentication

- Email + password
- GitHub OAuth

### E. Other Features

- ⭐ Favourite collections and items
- 📌 Pin items to the top
- 🕘 Recently used items
- 📥 Import code from a file
- 📝 Markdown editor for text types
- 📤 File upload for file types (file / image)
- 💾 Export data (JSON / ZIP)
- 🌙 Dark mode by default, light mode optional

### F. AI Features (Pro only)

Powered by **OpenAI `gpt-5-nano`**.

| Feature                 | What it does                                                  |
| ----------------------- | ------------------------------------------------------------- |
| 🏷️ Auto-tag suggestions  | Suggests tags based on an item's title and content            |
| 📄 Summaries             | Generates a short summary / description of an item            |
| 💡 Explain This Code     | Plain-language explanation of a snippet or command            |
| ✨ Prompt Optimizer      | Rewrites a saved prompt to be clearer and more effective      |

---

## 🗄️ Data Model

### Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ ACCOUNT : "has"
    USER ||--o{ SESSION : "has"
    USER ||--o{ ITEM : "owns"
    USER ||--o{ COLLECTION : "owns"
    USER ||--o{ TAG : "owns"
    USER ||--o{ ITEM_TYPE : "creates (custom)"

    ITEM_TYPE ||--o{ ITEM : "classifies"
    ITEM_TYPE |o--o{ COLLECTION : "default type for"

    ITEM ||--o{ ITEM_COLLECTION : "appears in"
    COLLECTION ||--o{ ITEM_COLLECTION : "contains"

    ITEM }o--o{ TAG : "tagged with"

    USER {
        string id PK
        string email
        string password "hashed, nullable"
        boolean isPro
        string stripeCustomerId
        string stripeSubscriptionId
    }
    ITEM {
        string id PK
        string title
        enum contentType "TEXT | URL | FILE"
        text content
        string fileUrl
        string url
        boolean isFavorite
        boolean isPinned
        datetime lastUsedAt
    }
    ITEM_TYPE {
        string id PK
        string name
        string slug
        string icon
        string color
        boolean isSystem
        string userId FK "null = system"
    }
    COLLECTION {
        string id PK
        string name
        boolean isFavorite
        string defaultTypeId FK
    }
    ITEM_COLLECTION {
        string itemId PK
        string collectionId PK
        datetime addedAt
    }
    TAG {
        string id PK
        string name
        string userId FK
    }
```

### Prisma Schema (Prisma 7)

> Draft, not set in stone. Includes the standard Auth.js models needed by `@auth/prisma-adapter`.

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client"           // Prisma 7 generator (replaces prisma-client-js)
  output   = "../src/generated/prisma" // output path is required in Prisma 7
}

datasource db {
  provider = "postgresql"
  // No `url` here in Prisma 7: it lives in prisma.config.ts and the driver adapter
}

// ─────────────────────────────────────────────
// Auth (Auth.js / NextAuth v5)
// ─────────────────────────────────────────────

model User {
  id            String    @id @default(cuid())
  name          String?
  email         String?   @unique
  emailVerified DateTime?
  image         String?
  password      String?   // bcrypt/argon2 hash; null for OAuth-only users

  // Billing
  isPro                Boolean @default(false)
  stripeCustomerId     String? @unique
  stripeSubscriptionId String? @unique

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  accounts    Account[]
  sessions    Session[]
  items       Item[]
  itemTypes   ItemType[]
  collections Collection[]
  tags        Tag[]
}

model Account {
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String?
  access_token      String?
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String?
  session_state     String?

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@id([provider, providerAccountId])
}

model Session {
  sessionToken String   @unique
  userId       String
  expires      DateTime

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model VerificationToken {
  identifier String
  token      String
  expires    DateTime

  @@id([identifier, token])
}

// ─────────────────────────────────────────────
// DevStash domain
// ─────────────────────────────────────────────

enum ContentType {
  TEXT // snippet, prompt, note, command
  URL  // link
  FILE // file, image
}

model ItemType {
  id          String      @id @default(cuid())
  name        String      // "Snippet"
  slug        String      // "snippets" -> /items/snippets
  icon        String      // Lucide icon name, e.g. "Code"
  color       String      // hex, e.g. "#3b82f6"
  contentType ContentType
  isSystem    Boolean     @default(false)
  requiresPro Boolean     @default(false)

  userId String? // null for system types
  user   User?   @relation(fields: [userId], references: [id], onDelete: Cascade)

  items                 Item[]
  defaultForCollections Collection[] @relation("CollectionDefaultType")

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([userId, slug])
}

model Item {
  id          String      @id @default(cuid())
  title       String
  description String?
  contentType ContentType

  // TEXT
  content  String? @db.Text
  language String? // e.g. "typescript", for syntax highlighting

  // FILE
  fileUrl  String? // R2 object key or URL
  fileName String? // original filename
  fileSize Int?    // bytes
  mimeType String?

  // URL
  url String?

  isFavorite Boolean   @default(false)
  isPinned   Boolean   @default(false)
  lastUsedAt DateTime? // powers "Recently used"

  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  itemTypeId String
  itemType   ItemType @relation(fields: [itemTypeId], references: [id])

  tags        Tag[]            // implicit many-to-many
  collections ItemCollection[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId, itemTypeId])
  @@index([userId, isPinned])
  @@index([userId, lastUsedAt])
}

model Collection {
  id          String  @id @default(cuid())
  name        String
  description String?
  isFavorite  Boolean @default(false)

  defaultTypeId String?   // used for new, empty collections
  defaultType   ItemType? @relation("CollectionDefaultType", fields: [defaultTypeId], references: [id])

  userId String
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)

  items ItemCollection[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId])
}

model ItemCollection {
  itemId       String
  collectionId String
  addedAt      DateTime @default(now())

  item       Item       @relation(fields: [itemId], references: [id], onDelete: Cascade)
  collection Collection @relation(fields: [collectionId], references: [id], onDelete: Cascade)

  @@id([itemId, collectionId])
  @@index([collectionId])
}

model Tag {
  id     String @id @default(cuid())
  name   String
  userId String
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)

  items Item[]

  @@unique([userId, name])
}
```

### Prisma Config & Client

```ts
// prisma.config.ts  (Prisma 7.10+ `prisma init` names this prisma7.config.ts. Keep only one.)
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts", // seeds the 7 system item types
  },
  datasource: {
    url: env("DIRECT_URL"), // direct (non-pooled) Neon URL for migrations
  },
});
```

```ts
// src/lib/prisma.ts
import { PrismaClient } from "@/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! });

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
```

---

## 🛠️ Tech Stack

| Layer            | Choice                                              | Notes                                                       |
| ---------------- | --------------------------------------------------- | ----------------------------------------------------------- |
| Framework        | **Next.js 16** (App Router) + **React 19**          | SSR pages with dynamic client components; one repo          |
| Language         | **TypeScript**                                      | Strict mode                                                 |
| Database         | **Neon** (serverless PostgreSQL)                    | Pooled URL for the app, direct URL for migrations           |
| ORM              | **Prisma 7**                                        | `prisma-client` generator + `@prisma/adapter-neon`          |
| Auth             | **Auth.js / NextAuth v5**                           | Credentials (email/password) + GitHub OAuth, Prisma adapter |
| File storage     | **Cloudflare R2**                                   | S3-compatible; presigned uploads                            |
| AI               | **OpenAI `gpt-5-nano`**                             | Called from server routes only                              |
| Payments         | **Stripe**                                          | Checkout + Customer Portal + webhooks                       |
| Styling          | **Tailwind CSS v4** + **shadcn/ui**                 | Dark theme by default                                       |
| Icons            | **Lucide React**                                    | Ships with shadcn/ui                                        |
| Caching          | **Redis** *(maybe, later)*                          | e.g. Upstash, only if needed                                |

### Key version notes

- **Next.js 16** renamed `middleware.ts` to **`proxy.ts`**. Route protection with Auth.js becomes:
  ```ts
  // src/proxy.ts
  export { auth as proxy } from "@/auth";
  ```
- **Prisma 7** requires a **driver adapter**, a custom **`output`** path, and connection URLs in **`prisma.config.ts`** (not `schema.prisma`).
- **Auth.js Credentials provider** only works with the **JWT session strategy** (`session: { strategy: "jwt" }`), even when using the Prisma adapter.

---

## 🏛️ Architecture

```mermaid
flowchart LR
    subgraph Client["🖥️ Browser"]
        UI["Next.js pages<br/>React 19 + shadcn/ui"]
        Drawer["Item drawer<br/>Markdown editor"]
    end

    subgraph Server["⚙️ Next.js 16 (single app)"]
        Proxy["proxy.ts<br/>auth guard"]
        RSC["Server Components<br/>& Server Actions"]
        API["API routes<br/>/api/*"]
        Auth["Auth.js v5"]
    end

    subgraph Services["☁️ External services"]
        Neon[("Neon<br/>PostgreSQL")]
        R2[("Cloudflare R2<br/>files & images")]
        OpenAI["OpenAI<br/>gpt-5-nano"]
        Stripe["Stripe<br/>billing"]
        GitHub["GitHub OAuth"]
    end

    UI --> Proxy --> RSC
    Drawer --> API
    RSC -->|Prisma 7| Neon
    API -->|Prisma 7| Neon
    API -->|presigned URL| R2
    Drawer -.->|direct upload| R2
    API --> OpenAI
    API --> Stripe
    Stripe -.->|webhook| API
    Auth --> GitHub
    Auth --> Neon
```

### File upload flow

```mermaid
sequenceDiagram
    actor U as User
    participant App as Next.js API
    participant R2 as Cloudflare R2
    participant DB as Neon

    U->>App: Request upload (name, size, type)
    App->>App: Check isPro + size limits
    App-->>U: Presigned PUT URL
    U->>R2: Upload file directly
    U->>App: Confirm upload
    App->>DB: Create Item (FILE)
    App-->>U: Item created ✅
```

---

## 🗺️ Routes & Project Structure

### Pages

| Route                       | Purpose                                         |
| --------------------------- | ----------------------------------------------- |
| `/`                         | Marketing / landing page                        |
| `/sign-in`, `/sign-up`      | Auth                                            |
| `/dashboard`                | Collection grid + recent / pinned items         |
| `/items/[type]`             | All items of a type, e.g. `/items/snippets`     |
| `/collections`              | All collections                                 |
| `/collections/[id]`         | One collection's items                          |
| `/favorites`                | Favourite items and collections                 |
| `/search`                   | Search results                                  |
| `/settings`                 | Profile, appearance, export                     |
| `/settings/billing`         | Plan, upgrade, Stripe portal                    |

### API routes

| Route                          | Purpose                              |
| ------------------------------ | ------------------------------------ |
| `/api/auth/[...nextauth]`      | Auth.js handlers                     |
| `/api/upload`                  | Presigned R2 upload URLs             |
| `/api/ai/tags`                 | Auto-tag suggestions                 |
| `/api/ai/summary`              | Item summary                         |
| `/api/ai/explain`              | Explain code                         |
| `/api/ai/optimize-prompt`      | Prompt optimizer                     |
| `/api/export`                  | JSON / ZIP export                    |
| `/api/stripe/checkout`         | Create Checkout session              |
| `/api/stripe/portal`           | Open Customer Portal                 |
| `/api/webhooks/stripe`         | Subscription status updates          |

> Item / collection CRUD can use **Server Actions** rather than REST routes.

### Suggested folder layout

```text
devstash/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts                # system item types
├── prisma.config.ts
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   ├── (auth)/sign-in/  (auth)/sign-up/
│   │   ├── (app)/
│   │   │   ├── dashboard/
│   │   │   ├── items/[type]/
│   │   │   ├── collections/[id]/
│   │   │   ├── favorites/
│   │   │   ├── search/
│   │   │   └── settings/
│   │   └── api/
│   ├── actions/               # server actions (items, collections, tags)
│   ├── components/
│   │   ├── ui/                # shadcn/ui
│   │   ├── items/             # ItemCard, ItemDrawer, editors
│   │   ├── collections/
│   │   └── layout/            # Sidebar, TopBar, CommandMenu
│   ├── generated/prisma/      # Prisma client output (git-ignored)
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── r2.ts
│   │   ├── openai.ts
│   │   ├── stripe.ts
│   │   └── limits.ts          # free/pro checks
│   ├── auth.ts
│   ├── auth.config.ts
│   └── proxy.ts
└── .env
```

---

## 💳 Monetization

Freemium model.

| Feature                    | Free             | Pro               |
| -------------------------- | :--------------: | :---------------: |
| Items                      | 50               | Unlimited         |
| Collections                | 3                | Unlimited         |
| Text & link types          | ✅               | ✅                |
| File & image uploads       | ❌               | ✅                |
| Custom types *(later)*     | ❌               | ✅                |
| Search                     | Basic            | Basic (+ advanced later) |
| AI features                | ❌               | ✅                |
| Export (JSON / ZIP)        | ❌               | ✅                |
| Priority support           | ❌               | ✅                |
| **Price**                  | **£0 / $0**      | **$8 / month** or **$72 / year** (25% saving) |

### Implementation notes

- Centralise checks in `src/lib/limits.ts` (e.g. `canCreateItem(user)`, `canUseAI(user)`).
- Enforce limits **on the server** (actions/API routes), and mirror them in the UI with upgrade prompts.
- Stripe webhooks (`customer.subscription.created/updated/deleted`) update `isPro` and the Stripe IDs.
- **During development, all users get everything.** Use a flag such as `PRO_FEATURES_FOR_ALL=true` that `limits.ts` respects, so the Pro foundation is in place but not enforced yet.

---

## 🎨 UI / UX

### Principles

- Modern, minimal, developer-focused
- Dark mode by default, light mode optional
- Clean typography, generous whitespace
- Subtle borders and shadows
- Syntax highlighting for code blocks (e.g. [Shiki](https://shiki.style))
- Inspiration: [Notion](https://notion.so), [Linear](https://linear.app), [Raycast](https://raycast.com)

### Layout

```text
┌──────────────┬────────────────────────────────────────────┐
│  DevStash    │  🔍 Search…  (⌘K)                 + New    │
│              ├────────────────────────────────────────────┤
│  TYPES       │  Collections                               │
│  </> Snippets│  ┌─────────┐ ┌─────────┐ ┌─────────┐       │
│  ✨ Prompts  │  │ React   │ │ Context │ │ Python  │       │
│  >_ Commands │  │ Patterns│ │ Files   │ │ Snippets│       │
│  🗒 Notes    │  └─────────┘ └─────────┘ └─────────┘       │
│  🔗 Links    │   (background = dominant item type colour)  │
│  📄 Files    │                                            │
│  🖼 Images   │  Pinned / Recent items                     │
│              │  ┃ useDebounce hook        snippet         │
│  COLLECTIONS │  ┃ Code review prompt      prompt          │
│  React…      │  ┃ docker compose up -d    command         │
│  Context…    │   (left border = item type colour)         │
└──────────────┴────────────────────────────────────────────┘
                     Item opens in a side drawer ──▶
```

- **Sidebar** (collapsible): item types linking to `/items/[type]`, plus latest collections.
- **Main area:** grid of collection cards, colour-coded by the item type they contain **most** of (background tint); items shown as cards with a coloured **border**.
- **Drawer:** view, edit and create items without leaving the page.

### Type colours & icons

Icons are from [Lucide](https://lucide.dev/icons).

| Type    | Colour                 | Hex       | Lucide icon                                          |
| ------- | ---------------------- | --------- | ---------------------------------------------------- |
| Snippet | 🟦 Blue                | `#3b82f6` | [`Code`](https://lucide.dev/icons/code)              |
| Prompt  | 🟪 Purple              | `#8b5cf6` | [`Sparkles`](https://lucide.dev/icons/sparkles)      |
| Command | 🟧 Orange              | `#f97316` | [`Terminal`](https://lucide.dev/icons/terminal)      |
| Note    | 🟨 Yellow              | `#fde047` | [`StickyNote`](https://lucide.dev/icons/sticky-note) |
| File    | ⬜ Gray                | `#6b7280` | [`File`](https://lucide.dev/icons/file)              |
| Image   | 🩷 Pink                | `#ec4899` | [`Image`](https://lucide.dev/icons/image)            |
| Link    | 🟩 Emerald             | `#10b981` | [`Link`](https://lucide.dev/icons/link)              |

> 💡 Import `ImageIcon` and `LinkIcon` from `lucide-react` to avoid clashing with Next.js's `Image` and `Link` components.

> 💡 Note yellow `#fde047` is very light. Check contrast in light mode (it may need a darker text/border variant).

```ts
// src/lib/item-types.ts — single source of truth (also used by prisma/seed.ts)
export const SYSTEM_ITEM_TYPES = [
  { name: "Snippet", slug: "snippets", icon: "Code",       color: "#3b82f6", contentType: "TEXT", requiresPro: false },
  { name: "Prompt",  slug: "prompts",  icon: "Sparkles",   color: "#8b5cf6", contentType: "TEXT", requiresPro: false },
  { name: "Command", slug: "commands", icon: "Terminal",   color: "#f97316", contentType: "TEXT", requiresPro: false },
  { name: "Note",    slug: "notes",    icon: "StickyNote", color: "#fde047", contentType: "TEXT", requiresPro: false },
  { name: "Link",    slug: "links",    icon: "Link",       color: "#10b981", contentType: "URL",  requiresPro: false },
  { name: "File",    slug: "files",    icon: "File",       color: "#6b7280", contentType: "FILE", requiresPro: true  },
  { name: "Image",   slug: "images",   icon: "Image",      color: "#ec4899", contentType: "FILE", requiresPro: true  },
] as const;
```

### Responsive

- Desktop-first, but fully usable on mobile
- Sidebar becomes a slide-out drawer on mobile

### Micro-interactions

- Smooth transitions
- Hover states on cards
- Toast notifications for actions (shadcn/ui `Sonner`)
- Loading skeletons

---

## 🔐 Environment Variables

```bash
# Database (Neon)
DATABASE_URL=          # pooled connection, used by the app
DIRECT_URL=            # direct connection, used by Prisma migrations

# Auth.js
AUTH_SECRET=
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=

# Cloudflare R2
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_PUBLIC_URL=

# OpenAI
OPENAI_API_KEY=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_MONTHLY=
STRIPE_PRICE_YEARLY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Feature flags
PRO_FEATURES_FOR_ALL=true   # dev only
```

---

## ⚠️ Development Rules

> **🚫 NEVER use `prisma db push` or change the database structure directly.**
> All schema changes go through migrations: created and run in **dev**, then applied in **prod**.

```bash
# Development: create + apply a migration
npx prisma migrate dev --name <descriptive_name>

# Production / CI: apply pending migrations
npx prisma migrate deploy

# Regenerate the client after schema changes
npx prisma generate

# Seed system item types
npx prisma db seed
```

Other conventions:

- Keep all AI, R2 and Stripe calls **server-side**.
- Validate all inputs with a schema library (e.g. [Zod](https://zod.dev)).
- Always scope queries by `userId`, so users can only see their own data.

---

## 🧭 Suggested Roadmap

| Phase | Focus                                                                       |
| ----- | --------------------------------------------------------------------------- |
| **1** | Project setup, Neon + Prisma 7, schema, first migration, seed system types  |
| **2** | Auth (email/password + GitHub), protected routes via `proxy.ts`             |
| **3** | App shell: sidebar, dashboard, dark mode, responsive drawer                 |
| **4** | Items CRUD in drawer, Markdown editor, syntax highlighting, tags            |
| **5** | Collections, multi-collection membership, favourites, pins, recently used   |
| **6** | Search + ⌘K command palette                                                 |
| **7** | R2 file & image uploads, import code from file                              |
| **8** | AI features (tags, summary, explain, prompt optimizer)                      |
| **9** | Stripe billing, limits enforcement, export (JSON / ZIP)                     |
| **10**| Polish: skeletons, toasts, transitions, landing page                        |

---

## 📝 Open Questions & Review Notes

Changes made while cleaning up the original notes, and things still to decide:

1. **Content types:** the original `contentType` was `text | file`, but links are a third kind. Changed to an enum: `TEXT | URL | FILE`.
2. **Tags are now per-user** (`userId` + unique `[userId, name]`); otherwise everyone would share one global tag list. Added the item↔tag many-to-many relation.
3. **Added `slug` to `ItemType`** to drive routes like `/items/snippets`, and `requiresPro` to flag file/image types.
4. **Added `lastUsedAt` to `Item`** to support "Recently used".
5. **Added `mimeType`** to file items, useful for previews and downloads.
6. **AI Summaries** appear in the feature list but not in the Pro list. Assumed Pro-only.
7. **Export** is listed under general features *and* as Pro-only. Assumed Pro-only, as the pricing table says.
8. **Custom types** are planned "later". The schema already supports them (`ItemType.userId`, `isSystem = false`).
9. **Search for Pro:** decide whether Pro gets anything beyond basic search (e.g. full-text ranking, fuzzy matching).
10. **Auth library:** Auth.js maintenance has moved to the Better Auth team. v5 still works well with Next.js 16, but [Better Auth](https://www.better-auth.com) is worth a look before committing.
11. **Upload limits:** define max file/image size and total storage per Pro user.
12. **Redis:** leave out until there is a measured need.

---

## 🔗 Reference Links

| Topic                  | Link                                                                                         |
| ---------------------- | -------------------------------------------------------------------------------------------- |
| Next.js 16             | https://nextjs.org/docs                                                                      |
| Next.js `proxy.ts`     | https://nextjs.org/docs/app/getting-started/proxy                                            |
| React 19               | https://react.dev                                                                            |
| Prisma 7 docs          | https://www.prisma.io/docs                                                                   |
| Upgrading to Prisma 7  | https://www.prisma.io/docs/orm/more/upgrade-guides/upgrading-versions/upgrading-to-prisma-7  |
| Prisma Config reference| https://www.prisma.io/docs/orm/reference/prisma-config-reference                             |
| Prisma + Neon (Neon)   | https://neon.com/docs/guides/prisma                                                          |
| Prisma Migrate + Neon  | https://neon.com/docs/guides/prisma-migrate                                                  |
| Auth.js (NextAuth v5)  | https://authjs.dev                                                                           |
| Auth.js Prisma adapter | https://authjs.dev/reference/adapter/prisma                                                  |
| Auth.js v5 migration   | https://authjs.dev/guides/upgrade-to-v5                                                      |
| Cloudflare R2          | https://developers.cloudflare.com/r2/                                                        |
| OpenAI API             | https://platform.openai.com/docs                                                             |
| Stripe Billing         | https://docs.stripe.com/billing                                                              |
| Tailwind CSS v4        | https://tailwindcss.com/docs                                                                 |
| shadcn/ui              | https://ui.shadcn.com                                                                        |
| Lucide icons           | https://lucide.dev/icons                                                                     |
| Mermaid (diagrams)     | https://mermaid.js.org                                                                       |

---

## 🖼️ Screenshots

Refer to the screenshots below as a base for the dashboard UI. It does not have to be exact. Use it as a reference:

- @context/screenshots/dashboard-ui-drawer.png
- @context/screenshots/dashboard-ui-main.png

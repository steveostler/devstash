import type { SystemItemTypeSlug } from "../src/lib/item-types";

export interface SeedItem {
  type: SystemItemTypeSlug;
  title: string;
  description: string;
  content?: string;
  language?: string;
  url?: string;
  tags?: string[];
  isPinned?: boolean;
}

export interface SeedCollection {
  name: string;
  description: string;
  isFavorite?: boolean;
  items: SeedItem[];
}

export const DEMO_USER = {
  email: "demo@devstash.io",
  name: "Demo User",
  password: "12345678",
};

export const SEED_COLLECTIONS: SeedCollection[] = [
  {
    name: "React Patterns",
    description: "Reusable React patterns and hooks",
    isFavorite: true,
    items: [
      {
        type: "snippets",
        title: "useDebounce and useLocalStorage hooks",
        tags: ["react", "hooks", "typescript"],
        isPinned: true,
        description: "Debounce a changing value and persist state to localStorage",
        language: "typescript",
        content: `import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    const stored = window.localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : initialValue;
  });

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}`,
      },
      {
        type: "snippets",
        title: "Context provider with compound components",
        tags: ["react", "context", "patterns"],
        description: "A typed context provider and a compound Tabs component",
        language: "typescript",
        content: `import { createContext, useContext, useState, type ReactNode } from "react";

interface TabsContextValue {
  active: string;
  setActive: (id: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs() {
  const context = useContext(TabsContext);
  if (!context) throw new Error("Tabs components must be used inside <Tabs>");
  return context;
}

export function Tabs({ defaultTab, children }: { defaultTab: string; children: ReactNode }) {
  const [active, setActive] = useState(defaultTab);
  return <TabsContext.Provider value={{ active, setActive }}>{children}</TabsContext.Provider>;
}

Tabs.Trigger = function TabsTrigger({ id, children }: { id: string; children: ReactNode }) {
  const { active, setActive } = useTabs();
  return (
    <button aria-selected={active === id} onClick={() => setActive(id)}>
      {children}
    </button>
  );
};

Tabs.Panel = function TabsPanel({ id, children }: { id: string; children: ReactNode }) {
  const { active } = useTabs();
  return active === id ? <div>{children}</div> : null;
};`,
      },
      {
        type: "snippets",
        title: "Utility functions",
        tags: ["typescript", "utilities"],
        description: "cn class merger, formatBytes and a typed groupBy",
        language: "typescript",
        content: `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return \`\${(bytes / 1024 ** i).toFixed(decimals)} \${units[i]}\`;
}

export function groupBy<T, K extends PropertyKey>(items: T[], getKey: (item: T) => K) {
  return items.reduce(
    (groups, item) => {
      (groups[getKey(item)] ??= []).push(item);
      return groups;
    },
    {} as Record<K, T[]>,
  );
}`,
      },
    ],
  },
  {
    name: "AI Workflows",
    description: "AI prompts and workflow automations",
    items: [
      {
        type: "prompts",
        title: "Code review",
        tags: ["ai", "code-review"],
        isPinned: true,
        description: "Thorough review focused on bugs, security and readability",
        content: `You are a senior software engineer reviewing a pull request.

Review the code below and report:
1. Bugs and logic errors, including edge cases
2. Security issues (input validation, auth checks, injection, secrets)
3. Performance problems (unnecessary work, N+1 queries, re-renders)
4. Readability and naming

For each finding give the line, the problem, why it matters and a suggested fix.
Rank findings from most to least severe. Do not comment on formatting.

\`\`\`
{{code}}
\`\`\``,
      },
      {
        type: "prompts",
        title: "Documentation generation",
        tags: ["ai", "docs"],
        description: "Generate clear docs for a function, module or API",
        content: `Write documentation for the code below for developers who will use it.

Include:
- A one-sentence summary of what it does
- Parameters and return value, with types
- At least one realistic usage example
- Errors it can throw and edge cases to know about

Use Markdown. Keep it concise and do not restate the implementation.

\`\`\`
{{code}}
\`\`\``,
      },
      {
        type: "prompts",
        title: "Refactoring assistance",
        tags: ["ai", "refactoring"],
        description: "Refactor code for clarity without changing behaviour",
        content: `Refactor the code below to improve readability and maintainability.

Rules:
- Do not change its behaviour or public API
- Prefer small, focused functions and clear names
- Remove duplication and dead code
- Keep the existing style and conventions

Return the refactored code, then a short list of what you changed and why.

\`\`\`
{{code}}
\`\`\``,
      },
    ],
  },
  {
    name: "DevOps",
    description: "Infrastructure and deployment resources",
    items: [
      {
        type: "snippets",
        title: "GitHub Actions CI for Next.js",
        tags: ["ci", "github-actions", "nextjs"],
        description: "Install, lint, type-check and build on every push and PR",
        language: "yaml",
        content: `name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npx tsc --noEmit
      - run: npm run build`,
      },
      {
        type: "commands",
        title: "Deploy with migrations",
        tags: ["deploy", "prisma"],
        description: "Apply pending Prisma migrations, then build and start",
        language: "bash",
        content: `npm ci && npx prisma migrate deploy && npm run build && npm run start`,
      },
      {
        type: "links",
        title: "Docker Compose documentation",
        tags: ["docker", "docs"],
        description: "Define and run multi-container applications",
        url: "https://docs.docker.com/compose/",
      },
      {
        type: "links",
        title: "GitHub Actions documentation",
        tags: ["github-actions", "ci", "docs"],
        description: "Workflows, runners and CI/CD automation",
        url: "https://docs.github.com/en/actions",
      },
    ],
  },
  {
    name: "Terminal Commands",
    description: "Useful shell commands for everyday development",
    items: [
      {
        type: "commands",
        title: "Undo last commit, keep changes",
        tags: ["git"],
        description: "Move HEAD back one commit and leave the changes staged",
        language: "bash",
        content: `git reset --soft HEAD~1`,
      },
      {
        type: "commands",
        title: "Clean up Docker",
        tags: ["docker", "cleanup"],
        description: "Remove stopped containers, unused networks, images and build cache",
        language: "bash",
        content: `docker system prune -a`,
      },
      {
        type: "commands",
        title: "Kill process on a port",
        tags: ["process", "macos", "linux"],
        isPinned: true,
        description: "Find and stop whatever is listening on port 3000",
        language: "bash",
        content: `lsof -ti :3000 | xargs kill -9`,
      },
      {
        type: "commands",
        title: "Check outdated packages",
        tags: ["npm", "security"],
        description: "List outdated dependencies and audit for vulnerabilities",
        language: "bash",
        content: `npm outdated && npm audit`,
      },
    ],
  },
  {
    name: "Design Resources",
    description: "UI/UX resources and references",
    items: [
      {
        type: "links",
        title: "Tailwind CSS documentation",
        tags: ["css", "tailwind", "docs"],
        description: "Utility classes, theming and configuration reference",
        url: "https://tailwindcss.com/docs",
      },
      {
        type: "links",
        title: "shadcn/ui",
        tags: ["components", "react", "tailwind"],
        description: "Accessible, customisable components built on Tailwind",
        url: "https://ui.shadcn.com",
      },
      {
        type: "links",
        title: "Material Design 3",
        tags: ["design-system", "ui"],
        description: "Google's design system: guidelines, components and tokens",
        url: "https://m3.material.io",
      },
      {
        type: "links",
        title: "Lucide icons",
        tags: ["icons", "ui"],
        description: "Open-source icon library used across DevStash",
        url: "https://lucide.dev/icons",
      },
    ],
  },
];

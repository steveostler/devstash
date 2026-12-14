// Mock data for the dashboard UI. Temporary: replaced by Prisma queries once the database is in place.

export type ContentType = "TEXT" | "URL" | "FILE";

export interface MockUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  isPro: boolean;
}

export interface MockItemType {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  contentType: ContentType;
  requiresPro: boolean;
  itemCount: number;
}

export interface MockCollection {
  id: string;
  name: string;
  description: string;
  isFavorite: boolean;
  typeCounts: Record<string, number>; // itemType slug -> number of items
  updatedAt: string;
}

export interface MockItem {
  id: string;
  title: string;
  description: string | null;
  contentType: ContentType;
  content: string | null;
  language: string | null;
  url: string | null;
  fileName: string | null;
  itemTypeId: string;
  collectionIds: string[];
  tags: string[];
  isFavorite: boolean;
  isPinned: boolean;
  lastUsedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export const currentUser: MockUser = {
  id: "user_1",
  name: "Alex Jordan",
  email: "alex@devstash.io",
  image: null,
  isPro: false,
};

export const itemTypes: MockItemType[] = [
  { id: "type_snippet", name: "Snippet", slug: "snippets", icon: "Code", color: "#3b82f6", contentType: "TEXT", requiresPro: false, itemCount: 24 },
  { id: "type_prompt", name: "Prompt", slug: "prompts", icon: "Sparkles", color: "#8b5cf6", contentType: "TEXT", requiresPro: false, itemCount: 18 },
  { id: "type_command", name: "Command", slug: "commands", icon: "Terminal", color: "#f97316", contentType: "TEXT", requiresPro: false, itemCount: 15 },
  { id: "type_note", name: "Note", slug: "notes", icon: "StickyNote", color: "#fde047", contentType: "TEXT", requiresPro: false, itemCount: 12 },
  { id: "type_link", name: "Link", slug: "links", icon: "Link", color: "#10b981", contentType: "URL", requiresPro: false, itemCount: 9 },
  { id: "type_file", name: "File", slug: "files", icon: "File", color: "#6b7280", contentType: "FILE", requiresPro: true, itemCount: 5 },
  { id: "type_image", name: "Image", slug: "images", icon: "Image", color: "#ec4899", contentType: "FILE", requiresPro: true, itemCount: 3 },
];

export const collections: MockCollection[] = [
  {
    id: "col_react",
    name: "React Patterns",
    description: "Hooks, compound components and render patterns I reach for.",
    isFavorite: true,
    typeCounts: { snippets: 12, notes: 4, links: 2 },
    updatedAt: "2026-12-14T12:00:00.000Z",
  },
  {
    id: "col_ai_prompts",
    name: "AI Prompt Library",
    description: "System messages, review prompts and agent workflows.",
    isFavorite: true,
    typeCounts: { prompts: 14, notes: 2, files: 1 },
    updatedAt: "2026-12-14T09:00:00.000Z",
  },
  {
    id: "col_devops",
    name: "DevOps Toolkit",
    description: "Docker, k8s and CI one-liners for daily ops.",
    isFavorite: false,
    typeCounts: { commands: 11, snippets: 3, links: 2 },
    updatedAt: "2026-12-13T16:00:00.000Z",
  },
  {
    id: "col_context",
    name: "Context Files",
    description: "AGENTS.md, cursor rules and project briefs.",
    isFavorite: false,
    typeCounts: { files: 4, prompts: 3, notes: 1 },
    updatedAt: "2026-12-13T10:00:00.000Z",
  },
  {
    id: "col_interview",
    name: "Interview Prep",
    description: "Algorithms, system design notes and talking points.",
    isFavorite: true,
    typeCounts: { notes: 6, snippets: 5, links: 3 },
    updatedAt: "2026-12-11T14:00:00.000Z",
  },
  {
    id: "col_python",
    name: "Python Snippets",
    description: "Scripts, data wrangling and FastAPI helpers.",
    isFavorite: false,
    typeCounts: { snippets: 9, commands: 2 },
    updatedAt: "2026-12-10T14:00:00.000Z",
  },
  {
    id: "col_design",
    name: "Design References",
    description: "UI inspiration, screenshots and component docs.",
    isFavorite: false,
    typeCounts: { links: 4, images: 3 },
    updatedAt: "2026-12-07T14:00:00.000Z",
  },
  {
    id: "col_git",
    name: "Git Workflows",
    description: "Rebase recipes, aliases and recovery commands.",
    isFavorite: false,
    typeCounts: { commands: 7, notes: 2 },
    updatedAt: "2026-11-30T14:00:00.000Z",
  },
];

export const items: MockItem[] = [
  {
    id: "item_1",
    title: "useDebounce hook",
    description: "Debounce any changing value.",
    contentType: "TEXT",
    content:
      "export function useDebounce<T>(value: T, delay = 300) {\n  const [debounced, setDebounced] = useState(value);\n\n  useEffect(() => {\n    const id = setTimeout(() => setDebounced(value), delay);\n    return () => clearTimeout(id);\n  }, [value, delay]);\n\n  return debounced;\n}",
    language: "typescript",
    url: null,
    fileName: null,
    itemTypeId: "type_snippet",
    collectionIds: ["col_react", "col_interview"],
    tags: ["react", "hooks"],
    isFavorite: true,
    isPinned: true,
    lastUsedAt: "2026-12-14T13:30:00.000Z",
    createdAt: "2026-11-02T10:00:00.000Z",
    updatedAt: "2026-12-14T12:00:00.000Z",
  },
  {
    id: "item_2",
    title: "Code review prompt",
    description: "Thorough review focused on bugs, security and readability.",
    contentType: "TEXT",
    content:
      "You are a senior engineer. Review the following code for correctness, security issues, performance problems and readability. List findings by severity, then suggest fixes.",
    language: null,
    url: null,
    fileName: null,
    itemTypeId: "type_prompt",
    collectionIds: ["col_ai_prompts"],
    tags: ["review", "ai"],
    isFavorite: true,
    isPinned: true,
    lastUsedAt: "2026-12-14T11:00:00.000Z",
    createdAt: "2026-10-20T09:00:00.000Z",
    updatedAt: "2026-12-14T09:00:00.000Z",
  },
  {
    id: "item_3",
    title: "docker compose up -d",
    description: "Start services in the background and rebuild.",
    contentType: "TEXT",
    content: "docker compose up -d --build",
    language: "bash",
    url: null,
    fileName: null,
    itemTypeId: "type_command",
    collectionIds: ["col_devops"],
    tags: ["docker"],
    isFavorite: false,
    isPinned: true,
    lastUsedAt: "2026-12-14T08:15:00.000Z",
    createdAt: "2026-09-12T15:00:00.000Z",
    updatedAt: "2026-12-13T16:00:00.000Z",
  },
  {
    id: "item_4",
    title: "Compound components pattern",
    description: "Share implicit state between parent and children via context.",
    contentType: "TEXT",
    content:
      "const TabsContext = createContext<TabsState | null>(null);\n\nexport function Tabs({ children }: { children: React.ReactNode }) {\n  const [active, setActive] = useState(0);\n  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>;\n}",
    language: "tsx",
    url: null,
    fileName: null,
    itemTypeId: "type_snippet",
    collectionIds: ["col_react"],
    tags: ["react", "patterns"],
    isFavorite: false,
    isPinned: false,
    lastUsedAt: "2026-12-13T17:45:00.000Z",
    createdAt: "2026-11-15T11:00:00.000Z",
    updatedAt: "2026-12-12T10:00:00.000Z",
  },
  {
    id: "item_5",
    title: "Agent system message",
    description: "Base system prompt for coding agents.",
    contentType: "TEXT",
    content:
      "You are a careful coding agent. Read the relevant files before editing, make minimal changes and explain non-obvious decisions briefly.",
    language: null,
    url: null,
    fileName: null,
    itemTypeId: "type_prompt",
    collectionIds: ["col_ai_prompts", "col_context"],
    tags: ["agents", "system-prompt"],
    isFavorite: false,
    isPinned: false,
    lastUsedAt: "2026-12-13T14:20:00.000Z",
    createdAt: "2026-11-28T08:00:00.000Z",
    updatedAt: "2026-12-13T10:00:00.000Z",
  },
  {
    id: "item_6",
    title: "kubectl rollout restart",
    description: "Restart all pods in a deployment.",
    contentType: "TEXT",
    content: "kubectl rollout restart deployment/<name> -n <namespace>",
    language: "bash",
    url: null,
    fileName: null,
    itemTypeId: "type_command",
    collectionIds: ["col_devops"],
    tags: ["k8s"],
    isFavorite: false,
    isPinned: false,
    lastUsedAt: "2026-12-12T16:00:00.000Z",
    createdAt: "2026-10-05T12:00:00.000Z",
    updatedAt: "2026-12-10T12:00:00.000Z",
  },
  {
    id: "item_7",
    title: "System design checklist",
    description: "Talking points for system design interviews.",
    contentType: "TEXT",
    content:
      "## Checklist\n\n1. Clarify requirements and scale\n2. Define the API\n3. Sketch the data model\n4. High-level architecture\n5. Bottlenecks, caching and trade-offs",
    language: "markdown",
    url: null,
    fileName: null,
    itemTypeId: "type_note",
    collectionIds: ["col_interview"],
    tags: ["interview", "system-design"],
    isFavorite: true,
    isPinned: false,
    lastUsedAt: "2026-12-11T19:00:00.000Z",
    createdAt: "2026-11-20T18:00:00.000Z",
    updatedAt: "2026-12-11T14:00:00.000Z",
  },
  {
    id: "item_8",
    title: "FastAPI dependency for DB session",
    description: "Yield a session per request.",
    contentType: "TEXT",
    content:
      "def get_db():\n    db = SessionLocal()\n    try:\n        yield db\n    finally:\n        db.close()",
    language: "python",
    url: null,
    fileName: null,
    itemTypeId: "type_snippet",
    collectionIds: ["col_python"],
    tags: ["python", "fastapi"],
    isFavorite: false,
    isPinned: false,
    lastUsedAt: "2026-12-10T15:30:00.000Z",
    createdAt: "2026-10-30T13:00:00.000Z",
    updatedAt: "2026-12-10T14:00:00.000Z",
  },
  {
    id: "item_9",
    title: "React docs: You Might Not Need an Effect",
    description: "When to avoid useEffect.",
    contentType: "URL",
    content: null,
    language: null,
    url: "https://react.dev/learn/you-might-not-need-an-effect",
    fileName: null,
    itemTypeId: "type_link",
    collectionIds: ["col_react", "col_interview"],
    tags: ["react", "docs"],
    isFavorite: false,
    isPinned: false,
    lastUsedAt: "2026-12-09T10:00:00.000Z",
    createdAt: "2026-09-01T10:00:00.000Z",
    updatedAt: "2026-12-09T10:00:00.000Z",
  },
  {
    id: "item_10",
    title: "AGENTS.md template",
    description: "Starter context file for new projects.",
    contentType: "FILE",
    content: null,
    language: null,
    url: null,
    fileName: "AGENTS.md",
    itemTypeId: "type_file",
    collectionIds: ["col_context"],
    tags: ["context", "agents"],
    isFavorite: false,
    isPinned: false,
    lastUsedAt: "2026-12-08T09:00:00.000Z",
    createdAt: "2026-11-25T09:00:00.000Z",
    updatedAt: "2026-12-08T09:00:00.000Z",
  },
  {
    id: "item_11",
    title: "Dashboard inspiration",
    description: "Dark dashboard layout reference.",
    contentType: "FILE",
    content: null,
    language: null,
    url: null,
    fileName: "dashboard-inspo.png",
    itemTypeId: "type_image",
    collectionIds: ["col_design"],
    tags: ["ui", "inspiration"],
    isFavorite: false,
    isPinned: false,
    lastUsedAt: "2026-12-07T14:00:00.000Z",
    createdAt: "2026-12-07T14:00:00.000Z",
    updatedAt: "2026-12-07T14:00:00.000Z",
  },
  {
    id: "item_12",
    title: "Undo last commit (keep changes)",
    description: "Move HEAD back one commit, keep the working tree.",
    contentType: "TEXT",
    content: "git reset --soft HEAD~1",
    language: "bash",
    url: null,
    fileName: null,
    itemTypeId: "type_command",
    collectionIds: ["col_git"],
    tags: ["git"],
    isFavorite: false,
    isPinned: false,
    lastUsedAt: "2026-12-05T11:00:00.000Z",
    createdAt: "2026-08-14T11:00:00.000Z",
    updatedAt: "2026-11-30T14:00:00.000Z",
  },
];

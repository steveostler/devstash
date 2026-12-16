// Single source of truth for the built-in item types (also used by prisma/seed.ts)
export const SYSTEM_ITEM_TYPES = [
  { name: "Snippet", slug: "snippets", icon: "Code", color: "#3b82f6", contentType: "TEXT", requiresPro: false },
  { name: "Prompt", slug: "prompts", icon: "Sparkles", color: "#8b5cf6", contentType: "TEXT", requiresPro: false },
  { name: "Command", slug: "commands", icon: "Terminal", color: "#f97316", contentType: "TEXT", requiresPro: false },
  { name: "Note", slug: "notes", icon: "StickyNote", color: "#fde047", contentType: "TEXT", requiresPro: false },
  { name: "File", slug: "files", icon: "File", color: "#6b7280", contentType: "FILE", requiresPro: true },
  { name: "Image", slug: "images", icon: "Image", color: "#ec4899", contentType: "FILE", requiresPro: true },
  { name: "Link", slug: "links", icon: "Link", color: "#10b981", contentType: "URL", requiresPro: false },
] as const;

export type SystemItemTypeSlug = (typeof SYSTEM_ITEM_TYPES)[number]["slug"];

import { Code, File, ImageIcon, LinkIcon, Sparkles, StickyNote, Terminal, type LucideIcon } from "lucide-react";
import type { MockCollection } from "@/lib/mock-data";

interface ItemTypeStyle {
  icon: LucideIcon;
  textClass: string;
  bgClass: string;
}

// Full class names are listed statically so Tailwind can detect them.
export const ITEM_TYPE_STYLES: Record<string, ItemTypeStyle> = {
  snippets: { icon: Code, textClass: "text-type-snippets", bgClass: "bg-type-snippets" },
  prompts: { icon: Sparkles, textClass: "text-type-prompts", bgClass: "bg-type-prompts" },
  commands: { icon: Terminal, textClass: "text-type-commands", bgClass: "bg-type-commands" },
  notes: { icon: StickyNote, textClass: "text-type-notes", bgClass: "bg-type-notes" },
  links: { icon: LinkIcon, textClass: "text-type-links", bgClass: "bg-type-links" },
  files: { icon: File, textClass: "text-type-files", bgClass: "bg-type-files" },
  images: { icon: ImageIcon, textClass: "text-type-images", bgClass: "bg-type-images" },
};

export const DEFAULT_ITEM_TYPE_STYLE: ItemTypeStyle = ITEM_TYPE_STYLES.files;

export function getItemTypeStyle(slug: string): ItemTypeStyle {
  return ITEM_TYPE_STYLES[slug] ?? DEFAULT_ITEM_TYPE_STYLE;
}

// The item type a collection holds most of, which sets its colour.
export function getDominantTypeSlug(collection: MockCollection): string | null {
  const entries = Object.entries(collection.typeCounts);
  if (entries.length === 0) return null;
  return entries.reduce((top, entry) => (entry[1] > top[1] ? entry : top))[0];
}

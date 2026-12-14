import { Code, File, ImageIcon, LinkIcon, Sparkles, StickyNote, Terminal, type LucideIcon } from "lucide-react";
import type { MockCollection } from "@/lib/mock-data";

interface ItemTypeStyle {
  icon: LucideIcon;
  textClass: string;
  bgClass: string;
  cardClass: string; // tinted background and border for collection cards
  accentBorderClass: string; // left border for item cards
}

// Full class names are listed statically so Tailwind can detect them.
export const ITEM_TYPE_STYLES: Record<string, ItemTypeStyle> = {
  snippets: {
    icon: Code,
    textClass: "text-type-snippets",
    bgClass: "bg-type-snippets",
    cardClass: "border-type-snippets/25 bg-type-snippets/5 hover:border-type-snippets/50",
    accentBorderClass: "border-l-type-snippets",
  },
  prompts: {
    icon: Sparkles,
    textClass: "text-type-prompts",
    bgClass: "bg-type-prompts",
    cardClass: "border-type-prompts/25 bg-type-prompts/5 hover:border-type-prompts/50",
    accentBorderClass: "border-l-type-prompts",
  },
  commands: {
    icon: Terminal,
    textClass: "text-type-commands",
    bgClass: "bg-type-commands",
    cardClass: "border-type-commands/25 bg-type-commands/5 hover:border-type-commands/50",
    accentBorderClass: "border-l-type-commands",
  },
  notes: {
    icon: StickyNote,
    textClass: "text-type-notes",
    bgClass: "bg-type-notes",
    cardClass: "border-type-notes/25 bg-type-notes/5 hover:border-type-notes/50",
    accentBorderClass: "border-l-type-notes",
  },
  links: {
    icon: LinkIcon,
    textClass: "text-type-links",
    bgClass: "bg-type-links",
    cardClass: "border-type-links/25 bg-type-links/5 hover:border-type-links/50",
    accentBorderClass: "border-l-type-links",
  },
  files: {
    icon: File,
    textClass: "text-type-files",
    bgClass: "bg-type-files",
    cardClass: "border-type-files/25 bg-type-files/5 hover:border-type-files/50",
    accentBorderClass: "border-l-type-files",
  },
  images: {
    icon: ImageIcon,
    textClass: "text-type-images",
    bgClass: "bg-type-images",
    cardClass: "border-type-images/25 bg-type-images/5 hover:border-type-images/50",
    accentBorderClass: "border-l-type-images",
  },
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

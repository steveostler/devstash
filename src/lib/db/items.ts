import type { Prisma } from "@/generated/prisma/client";
import { SYSTEM_ITEM_TYPES } from "@/lib/item-types";
import { prisma } from "@/lib/prisma";
import type { ItemStats, ItemSummary, ItemTypeSummary } from "@/types/items";

const SYSTEM_TYPE_ORDER: string[] = SYSTEM_ITEM_TYPES.map((type) => type.slug);

const ITEM_SUMMARY_SELECT = {
  id: true,
  title: true,
  description: true,
  isFavorite: true,
  isPinned: true,
  lastUsedAt: true,
  tags: { select: { name: true }, orderBy: { name: "asc" } },
  itemType: { select: { name: true, slug: true } },
} satisfies Prisma.ItemSelect;

type ItemSummaryRow = Prisma.ItemGetPayload<{ select: typeof ITEM_SUMMARY_SELECT }>;

function toItemSummary({ lastUsedAt, tags, ...item }: ItemSummaryRow): ItemSummary {
  return {
    ...item,
    lastUsedAt: lastUsedAt?.toISOString() ?? null,
    tags: tags.map((tag) => tag.name),
  };
}

export async function getPinnedItems(userId: string): Promise<ItemSummary[]> {
  const items = await prisma.item.findMany({
    where: { userId, isPinned: true },
    orderBy: { updatedAt: "desc" },
    select: ITEM_SUMMARY_SELECT,
  });
  return items.map(toItemSummary);
}

// Most recently used first; items never used fall back to most recently updated.
export async function getRecentItems(userId: string, limit: number): Promise<ItemSummary[]> {
  const items = await prisma.item.findMany({
    where: { userId },
    orderBy: [{ lastUsedAt: { sort: "desc", nulls: "last" } }, { updatedAt: "desc" }],
    take: limit,
    select: ITEM_SUMMARY_SELECT,
  });
  return items.map(toItemSummary);
}

export async function getItemStats(userId: string): Promise<ItemStats> {
  const [total, favorites] = await Promise.all([
    prisma.item.count({ where: { userId } }),
    prisma.item.count({ where: { userId, isFavorite: true } }),
  ]);
  return { total, favorites };
}

// System item types in their defined order, each with the number of the user's items of that type.
export async function getSystemItemTypes(userId: string): Promise<ItemTypeSummary[]> {
  const types = await prisma.itemType.findMany({
    where: { isSystem: true },
    select: {
      id: true,
      name: true,
      slug: true,
      requiresPro: true,
      _count: { select: { items: { where: { userId } } } },
    },
  });

  return types
    .map(({ _count, ...type }) => ({ ...type, itemCount: _count.items }))
    .sort((a, b) => SYSTEM_TYPE_ORDER.indexOf(a.slug) - SYSTEM_TYPE_ORDER.indexOf(b.slug));
}

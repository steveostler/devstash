import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import type { CollectionStats, CollectionSummary, SidebarCollections } from "@/types/collections";

const COLLECTION_SUMMARY_SELECT = {
  id: true,
  name: true,
  description: true,
  isFavorite: true,
  updatedAt: true,
  items: { select: { item: { select: { itemType: { select: { slug: true } } } } } },
} satisfies Prisma.CollectionSelect;

type CollectionSummaryRow = Prisma.CollectionGetPayload<{ select: typeof COLLECTION_SUMMARY_SELECT }>;

function toCollectionSummary({ items, updatedAt, ...collection }: CollectionSummaryRow): CollectionSummary {
  const typeCounts: Record<string, number> = {};
  for (const { item } of items) {
    const slug = item.itemType.slug;
    typeCounts[slug] = (typeCounts[slug] ?? 0) + 1;
  }
  return { ...collection, typeCounts, updatedAt: updatedAt.toISOString() };
}

export async function getRecentCollections(userId: string, limit: number): Promise<CollectionSummary[]> {
  const collections = await prisma.collection.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    take: limit,
    select: COLLECTION_SUMMARY_SELECT,
  });
  return collections.map(toCollectionSummary);
}

// All favourite collections, plus the most recently updated non-favourite ones.
export async function getSidebarCollections(userId: string, recentLimit: number): Promise<SidebarCollections> {
  const [favorites, recent] = await Promise.all([
    prisma.collection.findMany({
      where: { userId, isFavorite: true },
      orderBy: { name: "asc" },
      select: COLLECTION_SUMMARY_SELECT,
    }),
    prisma.collection.findMany({
      where: { userId, isFavorite: false },
      orderBy: { updatedAt: "desc" },
      take: recentLimit,
      select: COLLECTION_SUMMARY_SELECT,
    }),
  ]);
  return { favorites: favorites.map(toCollectionSummary), recent: recent.map(toCollectionSummary) };
}

export async function getCollectionStats(userId: string): Promise<CollectionStats> {
  const [total, favorites] = await Promise.all([
    prisma.collection.count({ where: { userId } }),
    prisma.collection.count({ where: { userId, isFavorite: true } }),
  ]);
  return { total, favorites };
}

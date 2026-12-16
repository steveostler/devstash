import { prisma } from "@/lib/prisma";
import type { CollectionStats, CollectionSummary } from "@/types/collections";

export async function getRecentCollections(userId: string, limit: number): Promise<CollectionSummary[]> {
  const collections = await prisma.collection.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    take: limit,
    select: {
      id: true,
      name: true,
      description: true,
      isFavorite: true,
      updatedAt: true,
      items: { select: { item: { select: { itemType: { select: { slug: true } } } } } },
    },
  });

  return collections.map(({ items, updatedAt, ...collection }) => {
    const typeCounts: Record<string, number> = {};
    for (const { item } of items) {
      const slug = item.itemType.slug;
      typeCounts[slug] = (typeCounts[slug] ?? 0) + 1;
    }
    return { ...collection, typeCounts, updatedAt: updatedAt.toISOString() };
  });
}

export async function getCollectionStats(userId: string): Promise<CollectionStats> {
  const [total, favorites] = await Promise.all([
    prisma.collection.count({ where: { userId } }),
    prisma.collection.count({ where: { userId, isFavorite: true } }),
  ]);
  return { total, favorites };
}

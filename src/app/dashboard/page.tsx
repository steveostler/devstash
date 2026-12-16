import { Suspense } from "react";
import { connection } from "next/server";
import { CollectionCard } from "@/components/collections/CollectionCard";
import { DashboardOverviewSkeleton } from "@/components/dashboard/DashboardOverviewSkeleton";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { StatsCards, type DashboardStats } from "@/components/dashboard/StatsCards";
import { ItemCard } from "@/components/items/ItemCard";
import { getCollectionStats, getRecentCollections } from "@/lib/db/collections";
import { getItemStats, getPinnedItems, getRecentItems } from "@/lib/db/items";
import { getCurrentUserId } from "@/lib/db/users";
import { currentUser } from "@/lib/mock-data";
import type { ItemSummary } from "@/types/items";

const RECENT_COLLECTIONS_LIMIT = 6;
const RECENT_ITEMS_LIMIT = 10;

function ItemList({ list }: { list: ItemSummary[] }) {
  return (
    <div className="space-y-2">
      {list.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}

async function DashboardOverview() {
  await connection();
  const userId = await getCurrentUserId();
  const [collectionStats, itemStats, recentCollections, pinnedItems, recentItems] = await Promise.all([
    getCollectionStats(userId),
    getItemStats(userId),
    getRecentCollections(userId, RECENT_COLLECTIONS_LIMIT),
    getPinnedItems(userId),
    getRecentItems(userId, RECENT_ITEMS_LIMIT),
  ]);

  const stats: DashboardStats = {
    items: itemStats.total,
    collections: collectionStats.total,
    favoriteItems: itemStats.favorites,
    favoriteCollections: collectionStats.favorites,
  };
  const firstName = currentUser.name.split(" ")[0];

  return (
    <div className="space-y-10">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">Welcome back, {firstName}</h1>
        <p className="text-muted-foreground">
          {stats.items} items across {stats.collections} collections.
        </p>
      </header>

      <StatsCards stats={stats} />

      <section>
        <SectionHeader title="Recent collections" count={collectionStats.total} viewAllHref="/collections" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recentCollections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      </section>

      {pinnedItems.length > 0 && (
        <section>
          <SectionHeader title="Pinned items" count={pinnedItems.length} />
          <ItemList list={pinnedItems} />
        </section>
      )}

      <section>
        <SectionHeader title="Recent items" />
        <ItemList list={recentItems} />
      </section>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense fallback={<DashboardOverviewSkeleton />}>
        <DashboardOverview />
      </Suspense>
    </div>
  );
}

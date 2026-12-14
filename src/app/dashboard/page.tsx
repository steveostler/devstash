import { CollectionCard } from "@/components/collections/CollectionCard";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { StatsCards, type DashboardStats } from "@/components/dashboard/StatsCards";
import { ItemCard } from "@/components/items/ItemCard";
import { collections, currentUser, items, itemTypes, type MockItem } from "@/lib/mock-data";

const RECENT_COLLECTIONS_LIMIT = 6;
const RECENT_ITEMS_LIMIT = 10;

const itemTypesById = new Map(itemTypes.map((type) => [type.id, type]));

const stats: DashboardStats = {
  items: itemTypes.reduce((total, type) => total + type.itemCount, 0),
  collections: collections.length,
  favoriteItems: items.filter((item) => item.isFavorite).length,
  favoriteCollections: collections.filter((collection) => collection.isFavorite).length,
};

const recentCollections = [...collections]
  .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  .slice(0, RECENT_COLLECTIONS_LIMIT);

const pinnedItems = items.filter((item) => item.isPinned);

const recentItems = items
  .filter((item): item is MockItem & { lastUsedAt: string } => item.lastUsedAt !== null)
  .sort((a, b) => b.lastUsedAt.localeCompare(a.lastUsedAt))
  .slice(0, RECENT_ITEMS_LIMIT);

function ItemList({ list }: { list: MockItem[] }) {
  return (
    <div className="space-y-2">
      {list.map((item) => (
        <ItemCard key={item.id} item={item} itemType={itemTypesById.get(item.itemTypeId)} />
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const firstName = currentUser.name.split(" ")[0];

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">Welcome back, {firstName}</h1>
        <p className="text-muted-foreground">
          {stats.items} items across {stats.collections} collections.
        </p>
      </header>

      <StatsCards stats={stats} />

      <section>
        <SectionHeader title="Recent collections" count={collections.length} viewAllHref="/collections" />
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

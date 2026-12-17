import { connection } from "next/server";
import { CollectionsGroup, TypesGroup } from "@/components/layout/SidebarNavGroups";
import { getSidebarCollections } from "@/lib/db/collections";
import { getSystemItemTypes } from "@/lib/db/items";
import { getCurrentUserId } from "@/lib/db/users";
import { currentUser } from "@/lib/mock-data";

const RECENT_COLLECTIONS_LIMIT = 4;

export async function SidebarNav() {
  await connection();
  const userId = await getCurrentUserId();
  const [itemTypes, collections] = await Promise.all([
    getSystemItemTypes(userId),
    getSidebarCollections(userId, RECENT_COLLECTIONS_LIMIT),
  ]);

  return (
    <>
      <TypesGroup itemTypes={itemTypes} isPro={currentUser.isPro} />
      {collections.favorites.length > 0 && (
        <CollectionsGroup label="Favorite collections" collections={collections.favorites} variant="favorite" />
      )}
      <CollectionsGroup label="Recent collections" collections={collections.recent} variant="recent" />
    </>
  );
}

import { Skeleton } from "@/components/ui/skeleton";

const STAT_CARD_COUNT = 4;
const COLLECTION_CARD_COUNT = 6;
const ITEM_ROW_COUNT = 4;

export function DashboardOverviewSkeleton() {
  return (
    <div className="space-y-10" aria-busy aria-label="Loading dashboard">
      <div className="space-y-2">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-5 w-48" />
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: STAT_CARD_COUNT }, (_, i) => (
          <Skeleton key={i} className="h-22 rounded-xl" />
        ))}
      </div>
      <div>
        <Skeleton className="mb-4 h-6 w-40" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: COLLECTION_CARD_COUNT }, (_, i) => (
            <Skeleton key={i} className="h-44 rounded-xl" />
          ))}
        </div>
      </div>
      <div>
        <Skeleton className="mb-4 h-6 w-32" />
        <div className="space-y-2">
          {Array.from({ length: ITEM_ROW_COUNT }, (_, i) => (
            <Skeleton key={i} className="h-18 rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}

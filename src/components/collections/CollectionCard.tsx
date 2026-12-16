import Link from "next/link";
import { Star } from "lucide-react";
import { RelativeTime } from "@/components/shared/RelativeTime";
import { cn } from "@/lib/utils";
import { getDominantTypeSlug, getItemTypeStyle } from "@/lib/item-type-styles";
import type { CollectionSummary } from "@/types/collections";

function sortedTypeCounts(collection: CollectionSummary): [string, number][] {
  return Object.entries(collection.typeCounts).sort((a, b) => b[1] - a[1]);
}

// One unit per item, so each type's segment width matches its share without inline styles.
function TypeBar({ counts }: { counts: [string, number][] }) {
  return (
    <div className="flex h-1.5" aria-hidden>
      {counts.flatMap(([slug, count], group) =>
        Array.from({ length: count }, (_, i) => (
          <span
            key={`${slug}-${i}`}
            className={cn(
              "flex-1",
              getItemTypeStyle(slug).bgClass,
              i === 0 && "rounded-l-full",
              i === 0 && group > 0 && "ml-1",
              i === count - 1 && "rounded-r-full",
            )}
          />
        )),
      )}
    </div>
  );
}

function TypeCounts({ counts }: { counts: [string, number][] }) {
  return (
    <ul className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
      {counts.map(([slug, count]) => {
        const { icon: Icon, textClass } = getItemTypeStyle(slug);
        return (
          <li key={slug} className="flex items-center gap-1">
            <Icon className={cn("size-4", textClass)} />
            <span className="tabular-nums">{count}</span>
            <span className="sr-only">{slug}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function CollectionCard({ collection }: { collection: CollectionSummary }) {
  const dominantSlug = getDominantTypeSlug(collection);
  const counts = sortedTypeCounts(collection);

  return (
    <Link
      href={`/collections/${collection.id}`}
      className={cn(
        "flex flex-col gap-4 rounded-xl border p-5 transition-colors",
        dominantSlug ? getItemTypeStyle(dominantSlug).cardClass : "bg-card hover:border-foreground/20",
      )}
    >
      <div className="space-y-1.5">
        <h3 className="flex items-center gap-2 font-medium">
          {collection.name}
          {collection.isFavorite && (
            <Star className="size-4 fill-muted-foreground text-muted-foreground" aria-label="Favorite" />
          )}
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{collection.description}</p>
      </div>
      <div className="mt-auto space-y-3">
        <TypeBar counts={counts} />
        <div className="flex items-center justify-between gap-2">
          <TypeCounts counts={counts} />
          <RelativeTime date={collection.updatedAt} className="shrink-0 text-sm text-muted-foreground" />
        </div>
      </div>
    </Link>
  );
}

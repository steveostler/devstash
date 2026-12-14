import { Pin, Star } from "lucide-react";
import { RelativeTime } from "@/components/shared/RelativeTime";
import type { MockItem, MockItemType } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { getItemTypeStyle } from "@/lib/item-type-styles";

interface ItemCardProps {
  item: MockItem;
  itemType: MockItemType | undefined;
}

export function ItemCard({ item, itemType }: ItemCardProps) {
  const style = getItemTypeStyle(itemType?.slug ?? "");
  const Icon = style.icon;

  return (
    <article
      className={cn(
        "flex items-start gap-3 rounded-lg border border-l-4 bg-card p-4 transition-colors hover:bg-accent/40",
        style.accentBorderClass,
      )}
    >
      <Icon className={cn("mt-0.5 size-4 shrink-0", style.textClass)} />
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <h3 className="truncate font-medium">{item.title}</h3>
          {item.isPinned && <Pin className="size-3.5 shrink-0 text-muted-foreground" aria-label="Pinned" />}
          {item.isFavorite && (
            <Star className="size-3.5 shrink-0 fill-muted-foreground text-muted-foreground" aria-label="Favorite" />
          )}
        </div>
        {item.description && <p className="truncate text-sm text-muted-foreground">{item.description}</p>}
        {item.tags.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 pt-1">
            {item.tags.map((tag) => (
              <li key={tag} className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1 text-xs text-muted-foreground">
        {itemType && <span className="lowercase">{itemType.name}</span>}
        {item.lastUsedAt && <RelativeTime date={item.lastUsedAt} />}
      </div>
    </article>
  );
}

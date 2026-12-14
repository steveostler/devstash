import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  count?: number;
  viewAllHref?: string;
}

export function SectionHeader({ title, count, viewAllHref }: SectionHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="flex items-baseline gap-2 font-medium">
        {title}
        {count !== undefined && <span className="text-sm text-muted-foreground tabular-nums">{count}</span>}
      </h2>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          View all
          <ArrowRight className="size-3.5" />
        </Link>
      )}
    </div>
  );
}

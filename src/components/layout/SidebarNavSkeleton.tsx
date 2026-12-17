import { SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_GROUPS = [
  { label: "Types", rows: 7 },
  { label: "Collections", rows: 4 },
];

function SkeletonRow() {
  return (
    <div className="flex h-8 items-center gap-2 px-2">
      <Skeleton className="size-4 rounded-md" />
      <Skeleton className="h-4 flex-1" />
    </div>
  );
}

export function SidebarNavSkeleton() {
  return (
    <div aria-busy aria-label="Loading navigation">
      {SKELETON_GROUPS.map((group) => (
        <SidebarGroup key={group.label}>
          <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {Array.from({ length: group.rows }, (_, i) => (
                <SkeletonRow key={i} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </div>
  );
}

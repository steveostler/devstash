"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Star } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useCloseSidebarOnNavigate } from "@/hooks/use-close-sidebar-on-navigate";
import { getDominantTypeSlug, getItemTypeStyle } from "@/lib/item-type-styles";
import { cn } from "@/lib/utils";
import type { CollectionSummary } from "@/types/collections";
import type { ItemTypeSummary } from "@/types/items";

interface TypesGroupProps {
  itemTypes: ItemTypeSummary[];
  isPro: boolean;
}

export function TypesGroup({ itemTypes, isPro }: TypesGroupProps) {
  const pathname = usePathname();
  const onNavigate = useCloseSidebarOnNavigate();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Types</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {itemTypes.map((type) => {
            const href = `/items/${type.slug}`;
            const { icon: Icon, textClass } = getItemTypeStyle(type.slug);
            return (
              <SidebarMenuItem key={type.id}>
                <SidebarMenuButton
                  isActive={pathname === href}
                  render={<Link href={href} onClick={onNavigate} />}
                >
                  <Icon className={textClass} />
                  <span>{type.name}s</span>
                </SidebarMenuButton>
                <SidebarMenuBadge className="text-muted-foreground">
                  {type.requiresPro && !isPro ? (
                    <span className="rounded border px-1 text-[10px] tracking-wide">PRO</span>
                  ) : (
                    type.itemCount
                  )}
                </SidebarMenuBadge>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

interface CollectionsGroupProps {
  label: string;
  collections: CollectionSummary[];
  variant: "favorite" | "recent";
}

// Coloured by the item type the collection holds most of.
function TypeDot({ collection }: { collection: CollectionSummary }) {
  const dominantSlug = getDominantTypeSlug(collection);
  const dotClass = dominantSlug ? getItemTypeStyle(dominantSlug).bgClass : "bg-muted-foreground";
  return <span className={cn("size-2 shrink-0 rounded-full", dotClass)} />;
}

export function CollectionsGroup({ label, collections, variant }: CollectionsGroupProps) {
  const pathname = usePathname();
  const onNavigate = useCloseSidebarOnNavigate();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {collections.map((collection) => {
            const href = `/collections/${collection.id}`;
            return (
              <SidebarMenuItem key={collection.id}>
                <SidebarMenuButton
                  isActive={pathname === href}
                  render={<Link href={href} onClick={onNavigate} />}
                >
                  {variant === "recent" && <TypeDot collection={collection} />}
                  <span>{collection.name}</span>
                </SidebarMenuButton>
                {variant === "favorite" && (
                  <SidebarMenuBadge>
                    <Star className="size-3.5 fill-muted-foreground text-muted-foreground" />
                  </SidebarMenuBadge>
                )}
              </SidebarMenuItem>
            );
          })}
          {variant === "recent" && (
            <SidebarMenuItem>
              <SidebarMenuButton
                size="sm"
                className="text-muted-foreground"
                render={<Link href="/collections" onClick={onNavigate} />}
              >
                <span>View all collections</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

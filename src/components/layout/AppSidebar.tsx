"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Archive, Settings, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { collections, currentUser, itemTypes, type MockCollection } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { getDominantTypeSlug, getItemTypeStyle } from "@/lib/item-type-styles";

const RECENT_COLLECTIONS_LIMIT = 4;

const favoriteCollections = collections.filter((collection) => collection.isFavorite);

const recentCollections = collections
  .filter((collection) => !collection.isFavorite)
  .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  .slice(0, RECENT_COLLECTIONS_LIMIT);

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function useCloseOnMobileNavigate() {
  const { isMobile, setOpenMobile } = useSidebar();
  return () => {
    if (isMobile) setOpenMobile(false);
  };
}

function TypesGroup() {
  const pathname = usePathname();
  const onNavigate = useCloseOnMobileNavigate();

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
                  {type.requiresPro && !currentUser.isPro ? (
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
  collections: MockCollection[];
  showFavoriteStar?: boolean;
  children?: ReactNode;
}

function CollectionsGroup({ label, collections, showFavoriteStar = false, children }: CollectionsGroupProps) {
  const pathname = usePathname();
  const onNavigate = useCloseOnMobileNavigate();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {collections.map((collection) => {
            const href = `/collections/${collection.id}`;
            const dominantSlug = getDominantTypeSlug(collection);
            const dotClass = dominantSlug ? getItemTypeStyle(dominantSlug).bgClass : "bg-muted-foreground";
            return (
              <SidebarMenuItem key={collection.id}>
                <SidebarMenuButton
                  isActive={pathname === href}
                  render={<Link href={href} onClick={onNavigate} />}
                >
                  <span className={cn("size-2 shrink-0 rounded-full", dotClass)} />
                  <span>{collection.name}</span>
                </SidebarMenuButton>
                {showFavoriteStar && (
                  <SidebarMenuBadge>
                    <Star className="size-3.5 fill-muted-foreground text-muted-foreground" />
                  </SidebarMenuBadge>
                )}
              </SidebarMenuItem>
            );
          })}
          {children}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

function UserArea() {
  const onNavigate = useCloseOnMobileNavigate();

  return (
    <div className="flex items-center gap-3 border-t border-sidebar-border px-2 pt-3">
      <Avatar size="lg">
        {currentUser.image && <AvatarImage src={currentUser.image} alt={currentUser.name} />}
        <AvatarFallback>{getInitials(currentUser.name)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{currentUser.name}</p>
        <p className="truncate text-xs text-muted-foreground">{currentUser.email}</p>
      </div>
      <Link
        href="/settings"
        onClick={onNavigate}
        aria-label="Settings"
        className="rounded-md p-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      >
        <Settings className="size-4" />
      </Link>
    </div>
  );
}

export function AppSidebar() {
  const onNavigate = useCloseOnMobileNavigate();

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader className="h-14 justify-center border-b border-sidebar-border">
        <Link href="/dashboard" onClick={onNavigate} className="flex items-center gap-2 px-2">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Archive className="size-4" />
          </span>
          <span className="font-semibold">DevStash</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <TypesGroup />
        <CollectionsGroup label="Favorite collections" collections={favoriteCollections} showFavoriteStar />
        <CollectionsGroup label="Recent collections" collections={recentCollections}>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="sm"
              className="text-muted-foreground"
              render={<Link href="/collections" onClick={onNavigate} />}
            >
              <span>View all collections</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </CollectionsGroup>
      </SidebarContent>
      <SidebarFooter>
        <UserArea />
      </SidebarFooter>
    </Sidebar>
  );
}

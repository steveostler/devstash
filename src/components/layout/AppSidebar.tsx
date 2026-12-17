"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Archive, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader } from "@/components/ui/sidebar";
import { useCloseSidebarOnNavigate } from "@/hooks/use-close-sidebar-on-navigate";
import { currentUser } from "@/lib/mock-data";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function UserArea() {
  const onNavigate = useCloseSidebarOnNavigate();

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

interface AppSidebarProps {
  children: ReactNode; // the navigation groups
}

export function AppSidebar({ children }: AppSidebarProps) {
  const onNavigate = useCloseSidebarOnNavigate();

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
      <SidebarContent>{children}</SidebarContent>
      <SidebarFooter>
        <UserArea />
      </SidebarFooter>
    </Sidebar>
  );
}

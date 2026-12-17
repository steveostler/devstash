import { Suspense } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { SidebarNav } from "@/components/layout/SidebarNav";
import { SidebarNavSkeleton } from "@/components/layout/SidebarNavSkeleton";
import { TopBar } from "@/components/layout/TopBar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <SidebarProvider>
      <AppSidebar>
        <Suspense fallback={<SidebarNavSkeleton />}>
          <SidebarNav />
        </Suspense>
      </AppSidebar>
      <SidebarInset className="h-svh overflow-hidden">
        <TopBar />
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}

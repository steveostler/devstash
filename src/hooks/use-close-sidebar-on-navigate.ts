import { useSidebar } from "@/components/ui/sidebar";

// Closes the mobile sidebar drawer when a link in it is followed.
export function useCloseSidebarOnNavigate() {
  const { isMobile, setOpenMobile } = useSidebar();
  return () => {
    if (isMobile) setOpenMobile(false);
  };
}

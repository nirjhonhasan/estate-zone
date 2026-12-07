import { Suspense } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import AppSidebar from "@/components/dashboard/sidebar/AppSidebar";
import SidebarNav from "@/components/dashboard/sidebar/SidebarNav";
import SidebarUser from "@/components/dashboard/sidebar/SidebarUser";
import NavSkeleton from "@/components/dashboard/sidebar/NavSkeleton";
import DashboardTopbar from "@/components/dashboard/DashboardTopbar";

export const metadata = {
  title: "Dashboard | Estate Zone",
};

// Every /dashboard page: sidebar on the left, page on the right
export default function DashboardLayout({ children }) {
  return (
    <SidebarProvider>
      <AppSidebar
        footer={
          <Suspense fallback={<Skeleton className="h-12 rounded-xl" />}>
            <SidebarUser />
          </Suspense>
        }
      >
        <Suspense fallback={<NavSkeleton />}>
          <SidebarNav />
        </Suspense>
      </AppSidebar>

      {/* min-w-0 lets wide tables scroll inside instead of stretching the page */}
      <SidebarInset className="min-w-0">
        <DashboardTopbar />
        <div className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}

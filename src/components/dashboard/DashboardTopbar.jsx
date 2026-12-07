import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import AuthButtons from "@/components/navbar/AuthButtons";

// Bar on top of every dashboard page
export default function DashboardTopbar() {
  return (
    // viewTransitionName keeps the top bar still during page change animations (see globals.css)
    <header style={{ viewTransitionName: "dashboard-header" }} className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-xl md:px-6">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-5 max-sm:hidden" />
      <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground max-sm:hidden">Dashboard</p>
      <div className="ml-auto min-w-0">
        <AuthButtons />
      </div>
    </header>
  );
}

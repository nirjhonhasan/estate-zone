import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import AuthButtons from "@/components/navbar/AuthButtons";

// Bar on top of every dashboard page
export default function DashboardTopbar() {
  return (
    // viewTransitionName keeps the top bar still during page change animations (see globals.css)
    <header
      style={{ viewTransitionName: "dashboard-header" }}
      className="sticky top-0 z-20 h-16 border-b border-border bg-background/80 backdrop-blur-xl"
    >
      {/* Same width and side padding as the page content below (dashboard/layout.js) */}
      <div className="mx-auto flex h-full w-full max-w-7xl items-center gap-3 px-4 md:px-8">
        <SidebarTrigger />
        <Separator orientation="vertical" className="h-5 max-sm:hidden" />
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground max-sm:hidden">
          Dashboard
        </p>
        <div className="ml-auto min-w-0">
          <AuthButtons />
        </div>
      </div>
    </header>
  );
}

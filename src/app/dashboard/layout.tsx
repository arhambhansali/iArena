import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { UserNav } from "@/components/dashboard/user-nav";
import { Logo } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="size-7 text-primary" />
            <span className="text-lg font-semibold font-headline">CyberSafe</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <DashboardNav />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 lg:h-[60px] lg:px-6 sticky top-0 z-20">
          <SidebarTrigger className="md:hidden" />
          <div className="w-full flex-1">
            <h1 className="text-lg font-semibold font-headline">Incident Dashboard</h1>
          </div>
          <Button size="sm" className="gap-1 hidden sm:flex">
            <PlusCircle className="h-4 w-4" />
            Submit Complaint
          </Button>
          <UserNav />
        </header>
        <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

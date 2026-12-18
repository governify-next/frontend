import {
  AppSidebar,
  AppSidebarInset,
  AppSidebarProvider,
} from "@/components/sidebar/sidebar";

export default function SidebarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppSidebarProvider>
      <AppSidebar />
      <AppSidebarInset>{children}</AppSidebarInset>
    </AppSidebarProvider>
  );
}

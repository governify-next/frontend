import { Breadcrumb, BreadcrumbList } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils/cn";

export function Page({
  breadcrumb,
  subheader,
  children,
}: {
  breadcrumb: React.ReactNode;
  subheader?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <header
        className={cn(
          "flex h-12 shrink-0 items-center gap-2",
          !subheader && "border-b",
        )}
      >
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-vertical:self-center data-[orientation=vertical]:h-4"
          />
          <Breadcrumb>
            <BreadcrumbList>{breadcrumb}</BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      {subheader}
      <div
        data-slot="page-content"
        className="flex min-h-0 flex-1 flex-col overflow-y-auto"
      >
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-1 flex-col gap-4 pt-4 pb-4 md:gap-6 md:pt-6 md:pb-6">
            <div className="flex flex-1 flex-col px-4 lg:px-6">{children}</div>
          </div>
        </div>
      </div>
    </>
  );
}

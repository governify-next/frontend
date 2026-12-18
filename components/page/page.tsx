import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils/cn";

export function Page({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page"
      className={cn("flex min-h-0 flex-1 flex-col", className)}
      {...props}
    />
  );
}

export function PageHeader({
  className,
  children,
  ...props
}: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="page-header"
      className={cn(
        "flex h-12 shrink-0 items-center gap-2 border-b [&:has(+[data-slot=page-tabs])]:border-b-0",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-vertical:self-center data-[orientation=vertical]:h-4"
        />
        {children}
      </div>
    </header>
  );
}

export function PageMain({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-main"
      className={cn("flex min-h-0 flex-1 flex-col overflow-y-auto", className)}
      {...props}
    >
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-1 flex-col gap-4 pt-4 pb-4 md:gap-6 md:pt-6 md:pb-6">
          <div className="flex flex-1 flex-col px-4 lg:px-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

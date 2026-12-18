import { cn } from "@/lib/utils/cn";

export function PageToolbar({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-toolbar"
      className={cn(
        "sticky top-0 z-10 -mx-4 mb-4 flex flex-col gap-2 bg-background px-4 pt-2 pb-4 lg:-mx-6 lg:px-6 @3xl/main:flex-row @3xl/main:flex-wrap @3xl/main:items-center",
        className,
      )}
      {...props}
    />
  );
}

import { cn } from "@/lib/utils/cn";

export function FilterBar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="filter-bar"
      className={cn(
        "flex flex-col gap-2 lg:flex-row lg:items-center",
        className,
      )}
      {...props}
    />
  );
}

export function FilterBarGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="filter-bar-group"
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  );
}

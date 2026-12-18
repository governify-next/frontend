import { cn } from "@/lib/utils/cn";

export function DataTableCellEmpty({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="data-table-cell-empty"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

export function DataTableCellIdentity({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="data-table-cell-identity"
      className={cn("flex items-center gap-3", className)}
      {...props}
    />
  );
}

export function DataTableCellContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="data-table-cell-content"
      className={cn("flex flex-col gap-1", className)}
      {...props}
    />
  );
}

export function DataTableCellTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="data-table-cell-title"
      className={cn("flex items-center gap-2 font-medium", className)}
      {...props}
    />
  );
}

export function DataTableCellDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="data-table-cell-description"
      className={cn("text-xs text-muted-foreground", className)}
      {...props}
    />
  );
}

"use client";
import { Fragment } from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  PaginationState,
  OnChangeFn,
} from "@tanstack/react-table";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";
import { DataTablePagination } from "@/components/data-table/data-table-pagination";
import { Pagination } from "@/types/pagination";
import { usePaginationParams } from "@/hooks/use-pagination-params";

export function ItemList<T>({
  data,
  renderItem,
  pagination,
  itemLabel,
  empty,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  data: T[];
  renderItem: (item: T) => React.ReactNode;
  pagination?: Pagination;
  itemLabel?: string;
  empty?: React.ReactNode;
}) {
  const isManualPagination = pagination !== undefined;
  const {
    pagination: state,
    pageCount,
    onPaginationChange,
  } = usePaginationParams(pagination);

  const handlePaginationChange: OnChangeFn<PaginationState> = (updater) => {
    if (!onPaginationChange || !state) return;
    const next = typeof updater === "function" ? updater(state) : updater;
    onPaginationChange(next);
  };

  const table = useReactTable({
    data,
    columns: [],
    getCoreRowModel: getCoreRowModel(),
    ...(isManualPagination
      ? {
          manualPagination: true,
          pageCount,
          rowCount: pagination.totalItems,
          state: { pagination: state },
          onPaginationChange: handlePaginationChange,
        }
      : {
          getPaginationRowModel: getPaginationRowModel(),
        }),
  });
  const rows = table.getRowModel().rows;

  return (
    <div
      data-slot="item-list"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    >
      <ItemGroup className="*:has-[[data-slot=item-list-link]]:relative *:has-[[data-slot=item-list-link]:focus-visible]:border-ring *:has-[[data-slot=item-list-link]:focus-visible]:ring-[3px] *:has-[[data-slot=item-list-link]:focus-visible]:ring-ring/50">
        {rows.length ? (
          rows.map((row) => (
            <Fragment key={row.id}>{renderItem(row.original as T)}</Fragment>
          ))
        ) : (
          empty
        )}
      </ItemGroup>
      {table.getRowCount() > 0 && (
        <DataTablePagination table={table} itemLabel={itemLabel} />
      )}
    </div>
  );
}

export function ItemListMedia({
  className,
  ...props
}: React.ComponentProps<typeof ItemMedia>) {
  return (
    <ItemMedia
      className={cn(
        "group-has-data-[slot=item-description]/item:translate-y-0 group-has-data-[slot=item-description]/item:self-center",
        className,
      )}
      {...props}
    />
  );
}

export function ItemListContent({
  className,
  ...props
}: React.ComponentProps<typeof ItemContent>) {
  return <ItemContent className={cn("min-w-0", className)} {...props} />;
}

export function ItemListDescription({
  className,
  ...props
}: React.ComponentProps<typeof ItemDescription>) {
  return (
    <ItemDescription className={cn("break-words", className)} {...props} />
  );
}

export function ItemListActions({
  className,
  ...props
}: React.ComponentProps<typeof ItemActions>) {
  return <ItemActions className={cn("relative gap-1", className)} {...props} />;
}

export function ItemListLink({
  className,
  ...props
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      data-slot="item-list-link"
      className={cn("outline-none after:absolute after:inset-0", className)}
      {...props}
    />
  );
}

const itemListMetaVariants = cva("text-xs text-muted-foreground", {
  variants: {
    hideBelow: {
      sm: "@max-sm/main:hidden",
      xl: "@max-xl/main:hidden",
    },
  },
});

export function ItemListMeta({
  hideBelow,
  className,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof itemListMetaVariants>) {
  return (
    <div
      data-slot="item-list-meta"
      data-hide-below={hideBelow ?? undefined}
      className={cn(itemListMetaVariants({ hideBelow }), className)}
      {...props}
    />
  );
}

export function ItemListActionsSeparator({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Separator>, "orientation">) {
  return (
    <Separator
      orientation="vertical"
      className={cn(
        "mx-2 data-vertical:h-5 data-vertical:self-center [[data-slot=item-list-meta][data-hide-below=sm]+&]:@max-sm/main:hidden [[data-slot=item-list-meta][data-hide-below=xl]+&]:@max-xl/main:hidden",
        className,
      )}
      {...props}
    />
  );
}

export function ItemListSkeleton() {
  return (
    <ItemGroup>
      {Array.from({ length: 5 }).map((_, index) => (
        <Item key={index} variant="outline">
          <ItemMedia>
            <Skeleton className="size-8" />
          </ItemMedia>
          <ItemListContent>
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-64" />
          </ItemListContent>
        </Item>
      ))}
    </ItemGroup>
  );
}

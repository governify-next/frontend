import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

export function ItemLegend({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="item-legend"
      className={cn(
        "flex flex-wrap justify-end gap-x-4 gap-y-1 text-xs text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

const itemLegendSwatchVariants = cva("h-3 w-1 shrink-0 rounded-full", {
  variants: {
    tone: {
      muted: "bg-muted-foreground/30",
      success: "bg-success",
    },
  },
  defaultVariants: {
    tone: "muted",
  },
});

export function ItemLegendItem({
  tone,
  className,
  children,
  ...props
}: React.ComponentProps<"li"> &
  VariantProps<typeof itemLegendSwatchVariants>) {
  return (
    <li
      data-slot="item-legend-item"
      className={cn("flex items-center gap-1.5", className)}
      {...props}
    >
      <span aria-hidden className={itemLegendSwatchVariants({ tone })} />
      {children}
    </li>
  );
}

import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import { formatCompactNumber, pluralize } from "@/lib/utils/formatter";
import { cn } from "@/lib/utils/cn";

const itemCountIconVariants = cva("size-3.5", {
  variants: {
    tone: {
      default: "",
      sky: "text-sky",
      violet: "text-violet",
      amber: "text-amber",
      green: "text-green",
    },
  },
  defaultVariants: {
    tone: "default",
  },
});

export function ItemCount({
  icon: Icon,
  tone,
  count,
  label,
  className,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof itemCountIconVariants> & {
    icon: LucideIcon;
    count: number;
    label: string;
  }) {
  return (
    <span
      data-slot="item-count"
      className={cn(
        "flex items-center gap-1 text-xs text-muted-foreground tabular-nums",
        className,
      )}
      {...props}
    >
      <Icon className={itemCountIconVariants({ tone })} />
      <span aria-hidden>{formatCompactNumber(count)}</span>
      <span className="sr-only">{pluralize(count, label)}</span>
    </span>
  );
}

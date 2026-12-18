import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { formatCompactNumber, pluralize } from "@/lib/utils/formatter";
import { cn } from "@/lib/utils/cn";

export function ItemStats({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-stats"
      className={cn(
        "grid w-full auto-cols-fr grid-flow-col divide-x rounded-md border text-xs text-muted-foreground tabular-nums @2xl/main:w-auto",
        className,
      )}
      {...props}
    />
  );
}

const itemStatIconVariants = cva("size-3.5", {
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

export function ItemStat({
  icon: Icon,
  tone,
  count,
  label,
  className,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof itemStatIconVariants> & {
    icon: LucideIcon;
    count: number;
    label: string;
  }) {
  const description = pluralize(count, label);
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          data-slot="item-stat"
          className={cn(
            "flex w-full items-center justify-center gap-1 py-1.5 @2xl/main:w-16",
            className,
          )}
          {...props}
        >
          <Icon className={itemStatIconVariants({ tone })} />
          <span aria-hidden>{formatCompactNumber(count)}</span>
          <span className="sr-only">{description}</span>
        </span>
      </TooltipTrigger>
      <TooltipContent>{description}</TooltipContent>
    </Tooltip>
  );
}

import { cva, type VariantProps } from "class-variance-authority";
import { Item } from "@/components/ui/item";
import { cn } from "@/lib/utils/cn";

const itemAccentVariants = cva("absolute inset-y-0 left-0 w-1", {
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

export function ItemAccent({
  color,
  tone,
  label,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Item>, "asChild" | "color"> &
  VariantProps<typeof itemAccentVariants> & {
    color?: string;
    label?: string;
  }) {
  return (
    <Item
      data-slot="item-accent"
      variant="outline"
      className={cn("relative overflow-hidden pl-5", className)}
      {...props}
    >
      <span
        aria-hidden
        className={itemAccentVariants({ tone })}
        style={color ? { backgroundColor: color } : undefined}
      />
      {label && <span className="sr-only">{label}</span>}
      {children}
    </Item>
  );
}

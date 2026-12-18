import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

export function PropertyList({
  className,
  ...props
}: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="property-list"
      className={cn("grid gap-5 @2xl/main:grid-cols-2", className)}
      {...props}
    />
  );
}

export function Property({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="property"
      className={cn(
        "flex min-w-0 flex-col gap-3 @2xl/main:has-data-[multiline=true]:col-span-2",
        className,
      )}
      {...props}
    />
  );
}

export function PropertyLabel({
  className,
  ...props
}: React.ComponentProps<"dt">) {
  return (
    <dt
      data-slot="property-label"
      className={cn("text-sm leading-snug font-medium", className)}
      {...props}
    />
  );
}

const propertyValueVariants = cva(
  "flex gap-2 rounded-md border bg-muted/40 px-2.5 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-muted-foreground",
  {
    variants: {
      multiline: {
        true: "max-h-32 min-h-16 items-start overflow-y-auto py-2",
        false: "min-h-9 items-center py-1.5",
      },
    },
    defaultVariants: { multiline: false },
  },
);

export function PropertyValue({
  icon,
  multiline,
  className,
  children,
  ...props
}: React.ComponentProps<"dd"> &
  VariantProps<typeof propertyValueVariants> & { icon?: React.ReactNode }) {
  return (
    <dd
      data-slot="property-value"
      data-multiline={multiline ?? false}
      className={cn(propertyValueVariants({ multiline }), className)}
      {...props}
    >
      {icon}
      <span className="min-w-0 break-words">{children}</span>
    </dd>
  );
}

export function PropertyEmpty({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="property-empty"
      className={cn("text-muted-foreground italic", className)}
      {...props}
    />
  );
}

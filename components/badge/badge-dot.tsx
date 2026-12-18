import { cn } from "@/lib/utils/cn";

export function BadgeDot({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge-dot"
      aria-hidden
      className={cn("size-1.5 shrink-0 rounded-full bg-current", className)}
      {...props}
    />
  );
}

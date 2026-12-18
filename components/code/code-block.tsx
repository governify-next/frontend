import { cn } from "@/lib/utils/cn";

export function CodeBlock({
  className,
  ...props
}: React.ComponentProps<"code">) {
  return (
    <code
      data-slot="code-block"
      className={cn(
        "block overflow-x-auto rounded-md border bg-muted px-2 py-2 text-xs whitespace-nowrap",
        className,
      )}
      {...props}
    />
  );
}

import { cn } from "@/lib/utils/cn";

export function PageTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      data-slot="page-title"
      className={cn("text-xl font-semibold tracking-tight", className)}
      {...props}
    />
  );
}

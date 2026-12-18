import { cn } from "@/lib/utils/cn";

export function AuthPanel({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="auth-panel"
      className={cn(
        "mx-auto flex w-full max-w-xs flex-1 flex-col justify-center gap-6",
        className,
      )}
      {...props}
    />
  );
}

export function AuthPanelHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="auth-panel-header"
      className={cn("flex flex-col items-center gap-1 text-center", className)}
      {...props}
    />
  );
}

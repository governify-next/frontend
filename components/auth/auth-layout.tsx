import { GalleryVerticalEnd } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export function AuthLayout({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="auth-layout"
      className={cn("grid min-h-svh lg:grid-cols-2", className)}
      {...props}
    >
      <main className="flex flex-col gap-4 p-6 md:p-10">{children}</main>
      <aside className="relative hidden bg-muted lg:block">
        <img
          src="/logo.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </aside>
    </div>
  );
}

export function AuthLayoutBrand({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="auth-layout-brand"
      className={cn(
        "flex items-center justify-center gap-2 font-medium md:justify-start",
        className,
      )}
      {...props}
    >
      <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <GalleryVerticalEnd className="size-4" />
      </div>
      {children}
    </div>
  );
}

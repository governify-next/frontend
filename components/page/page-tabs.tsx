"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

export function PageTabs({
  className,
  children,
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="page-tabs"
      className={cn("@container/page-tabs shrink-0 border-b px-4", className)}
      {...props}
    >
      <div className="flex h-10 w-full items-center justify-center gap-2 @3xl/page-tabs:-ml-1.5 @3xl/page-tabs:w-fit @3xl/page-tabs:gap-6">
        {children}
      </div>
    </nav>
  );
}

export function PageTab({
  href,
  className,
  ...props
}: React.ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      data-slot="page-tab"
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group/page-tab relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-base font-medium whitespace-nowrap text-foreground/60 transition-all hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring aria-[current=page]:text-foreground dark:text-muted-foreground dark:hover:text-foreground dark:aria-[current=page]:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-primary after:opacity-0 after:transition-opacity aria-[current=page]:after:opacity-100",
        className,
      )}
      {...props}
    />
  );
}

export function PageTabLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="page-tab-label"
      className={cn(
        "sr-only group-aria-[current=page]/page-tab:not-sr-only @3xl/page-tabs:not-sr-only",
        className,
      )}
      {...props}
    />
  );
}

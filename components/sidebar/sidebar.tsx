import Link from "next/link";
import { cookies } from "next/headers";
import { SystemRole } from "@/types/user";
import { Skeleton } from "@/components/ui/skeleton";
import * as React from "react";
import { Suspense } from "react";
import { Command, LayoutGrid, Users } from "lucide-react";

import { NavItems } from "@/components/sidebar/nav-items";
import { NavUser } from "@/components/sidebar/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { getCurrentUser } from "@/lib/auth/session";
import { ErrorPage } from "../errors";
import { bootEnv } from "@/lib/bootConfig";
import { cn } from "@/lib/utils/cn";

const data = {
  navItems: [
    {
      title: "Organizations",
      url: "/organizations",
      icon: <LayoutGrid />,
      roles: [SystemRole.USER, SystemRole.ADMIN, SystemRole.SUPERADMIN],
    },
    {
      title: "Users",
      url: "/users",
      icon: <Users />,
      roles: [SystemRole.ADMIN, SystemRole.SUPERADMIN],
    },
  ],
};

export async function AppSidebarProvider(
  props: React.ComponentProps<typeof SidebarProvider>,
) {
  const cookieStore = await cookies();

  return (
    <SidebarProvider
      defaultOpen={cookieStore.get("sidebar_state")?.value !== "false"}
      {...props}
    />
  );
}

export function AppSidebar({
  variant = "inset",
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant={variant} {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/organizations">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">
                    {bootEnv.FRONTEND_APP_NAME}
                  </span>
                  <span className="truncate text-xs">Workspace</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <Suspense fallback={<SidebarUserSectionSkeleton />}>
        <SidebarUserSection />
      </Suspense>
    </Sidebar>
  );
}

export function AppSidebarInset({
  className,
  ...props
}: React.ComponentProps<typeof SidebarInset>) {
  return (
    <SidebarInset
      className={cn(
        "h-svh overflow-hidden md:peer-data-[variant=inset]:h-[calc(100svh-(--spacing(4)))]",
        className,
      )}
      {...props}
    />
  );
}

async function SidebarUserSection() {
  const result = await getCurrentUser();
  if (!result.ok) {
    return (
      <ErrorPage
        result={result}
        message="Something went wrong while fetching current user."
      />
    );
  }

  const user = result.data;

  return (
    <>
      <SidebarContent>
        <NavItems
          items={data.navItems.filter((item) =>
            item.roles.includes(user.systemRole),
          )}
        />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </>
  );
}

function SidebarUserSectionSkeleton() {
  return (
    <>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {Array.from({ length: 2 }).map((_, index) => (
                <SidebarMenuItem key={index}>
                  <div className="flex h-9 items-center gap-2 p-2">
                    <Skeleton className="size-5 shrink-0 rounded-md" />
                    <Skeleton className="h-5 w-28" />
                  </div>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <Skeleton className="h-8 w-8 shrink-0 rounded-lg" />
              <div className="grid flex-1 gap-1">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-32" />
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}

import Link from "next/link";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { Command, LayoutGrid, Users } from "lucide-react";

import { ErrorPage } from "@/components/errors";
import { NavItems, NavItemsSkeleton } from "@/components/sidebar/nav-items";
import { NavUser, NavUserSkeleton } from "@/components/sidebar/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { getCurrentUser } from "@/lib/auth/session";
import { bootEnv } from "@/lib/bootConfig";
import { cn } from "@/lib/utils/cn";
import { SystemRole } from "@/types/user";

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
          items={[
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
          ].filter((item) => item.roles.includes(user.systemRole))}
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
        <NavItemsSkeleton />
      </SidebarContent>
      <SidebarFooter>
        <NavUserSkeleton />
      </SidebarFooter>
    </>
  );
}

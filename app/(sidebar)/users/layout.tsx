import { Suspense } from "react";
import { Page, PageHeader, PageMain } from "@/components/page/page";
import { PageContent } from "@/components/page/page-content";
import { PageBreadcrumb } from "@/components/page/page-breadcrumb";
import { Plus } from "lucide-react";
import { ButtonSkeleton } from "@/components/button-skeleton";
import { getCurrentUser } from "@/lib/auth/session";
import { UsersAdminActions } from "./_components/admin-actions";

async function UsersActions() {
  const result = await getCurrentUser();
  return result.ok ? (
    <UsersAdminActions currentUserRole={result.data.systemRole} />
  ) : null;
}

export default function UsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Page>
      <PageHeader>
        <PageBreadcrumb items={[{ type: "page", label: "Users" }]} />
      </PageHeader>
      <PageMain>
        <PageContent
          title="Users"
          description="Manage who has access to the platform, adjusting their details, roles and status."
          actions={
            <Suspense
              fallback={
                <ButtonSkeleton>
                  <Plus />
                  New user
                </ButtonSkeleton>
              }
            >
              <UsersActions />
            </Suspense>
          }
        >
          {children}
        </PageContent>
      </PageMain>
    </Page>
  );
}

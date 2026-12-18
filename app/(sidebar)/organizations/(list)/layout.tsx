import { Suspense } from "react";
import { Page, PageHeader, PageMain } from "@/components/page/page";
import { PageContent } from "@/components/page/page-content";
import { PageBreadcrumb } from "@/components/page/page-breadcrumb";
import { Plus } from "lucide-react";
import { ButtonSkeleton } from "@/components/button-skeleton";
import { getCurrentUser } from "@/lib/auth/session";
import { SystemRole } from "@/types/user";
import { OrganizationsAdminActions } from "./_components/admin-actions";

async function OrganizationsActions() {
  const result = await getCurrentUser();
  const isAdmin =
    result.ok &&
    (result.data.systemRole === SystemRole.ADMIN ||
      result.data.systemRole === SystemRole.SUPERADMIN);
  return isAdmin ? <OrganizationsAdminActions /> : null;
}

export default function OrganizationsListLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Page>
      <PageHeader>
        <PageBreadcrumb items={[{ type: "page", label: "Organizations" }]} />
      </PageHeader>
      <PageMain>
        <PageContent
          title="Organizations"
          description="Browse organizations and choose one to see its details."
          actions={
            <Suspense
              fallback={
                <ButtonSkeleton>
                  <Plus />
                  New organization
                </ButtonSkeleton>
              }
            >
              <OrganizationsActions />
            </Suspense>
          }
        >
          {children}
        </PageContent>
      </PageMain>
    </Page>
  );
}

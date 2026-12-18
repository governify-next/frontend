import { Page, PageHeader, PageMain } from "@/components/page/page";
import {
  PageActions,
  PageContent,
  PageContentBody,
  PageContentHeader,
  PageDescription,
  PageHeading,
  PageTitle,
} from "@/components/page/page-content";
import {
  PageBreadcrumb,
  PageBreadcrumbCurrent,
} from "@/components/page/page-breadcrumb";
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
        <PageBreadcrumb>
          <PageBreadcrumbCurrent>Organizations</PageBreadcrumbCurrent>
        </PageBreadcrumb>
      </PageHeader>
      <PageMain>
        <PageContent>
          <PageContentHeader>
            <PageHeading>
              <PageTitle>Organizations</PageTitle>
              <PageDescription>
                Browse organizations and choose one to see its details.
              </PageDescription>
            </PageHeading>
            <PageActions>
              <OrganizationsActions />
            </PageActions>
          </PageContentHeader>
          <PageContentBody>{children}</PageContentBody>
        </PageContent>
      </PageMain>
    </Page>
  );
}

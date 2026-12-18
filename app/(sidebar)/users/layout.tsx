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
        <PageBreadcrumb>
          <PageBreadcrumbCurrent>Users</PageBreadcrumbCurrent>
        </PageBreadcrumb>
      </PageHeader>
      <PageMain>
        <PageContent>
          <PageContentHeader>
            <PageHeading>
              <PageTitle>Users</PageTitle>
              <PageDescription>
                Manage who has access to the platform, adjusting their details,
                roles and status.
              </PageDescription>
            </PageHeading>
            <PageActions>
              <UsersActions />
            </PageActions>
          </PageContentHeader>
          <PageContentBody>{children}</PageContentBody>
        </PageContent>
      </PageMain>
    </Page>
  );
}

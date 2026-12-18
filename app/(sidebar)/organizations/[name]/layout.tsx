import { Page, PageHeader, PageMain } from "@/components/page/page";
import { PageBreadcrumb } from "@/components/page/page-breadcrumb";
import { getOrganization } from "@/data/organizations/fetch";
import { OrganizationTabsNav } from "./tabs-nav";
import { ErrorPage } from "@/components/errors";
import { isUserAdminOfOrganization } from "@/data/organizations/actions";

export default async function OrganizationLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  const [organizationResult, adminResult] = await Promise.all([
    getOrganization(decodeURIComponent(name)),
    isUserAdminOfOrganization(decodeURIComponent(name)),
  ]);

  if (!organizationResult.ok) {
    return (
      <ErrorPage
        result={organizationResult}
        message="Something went wrong while fetching organization."
      />
    );
  }

  if (!adminResult.ok) {
    return (
      <ErrorPage
        result={adminResult}
        message="Something went wrong while checking if user is admin of organization."
      />
    );
  }

  const organization = organizationResult.data;
  const title = organization.displayName || organization.name;
  const isAdmin = adminResult.data.isAdmin;

  return (
    <Page>
      <PageHeader>
        <PageBreadcrumb
          items={[
            { type: "link", label: "Organizations", href: "/organizations" },
            { type: "page", label: title },
          ]}
        />
      </PageHeader>
      <OrganizationTabsNav orgName={name} isAdmin={isAdmin} />
      <PageMain>{children}</PageMain>
    </Page>
  );
}

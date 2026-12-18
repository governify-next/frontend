import { Page, PageHeader, PageMain } from "@/components/page/page";
import {
  PageBreadcrumb,
  PageBreadcrumbLink,
  PageBreadcrumbCurrent,
} from "@/components/page/page-breadcrumb";
import { PageTab, PageTabLabel, PageTabs } from "@/components/page/page-tabs";
import { FileText, Network, Settings, Shield, Users } from "lucide-react";
import { getOrganization } from "@/data/organizations/fetch";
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
        <PageBreadcrumb>
          <PageBreadcrumbLink href="/organizations">
            Organizations
          </PageBreadcrumbLink>
          <PageBreadcrumbCurrent>{title}</PageBreadcrumbCurrent>
        </PageBreadcrumb>
      </PageHeader>
      <PageTabs aria-label="Organization sections">
        <PageTab href={`/organizations/${name}/scopes`}>
          <Network />
          <PageTabLabel>Scopes</PageTabLabel>
        </PageTab>
        <PageTab href={`/organizations/${name}/agreements`}>
          <FileText />
          <PageTabLabel>Agreements</PageTabLabel>
        </PageTab>
        {isAdmin && (
          <>
            <PageTab href={`/organizations/${name}/members`}>
              <Users />
              <PageTabLabel>Members</PageTabLabel>
            </PageTab>
            <PageTab href={`/organizations/${name}/roles`}>
              <Shield />
              <PageTabLabel>Roles</PageTabLabel>
            </PageTab>
            <PageTab href={`/organizations/${name}/settings`}>
              <Settings />
              <PageTabLabel>Settings</PageTabLabel>
            </PageTab>
          </>
        )}
      </PageTabs>
      <PageMain>{children}</PageMain>
    </Page>
  );
}

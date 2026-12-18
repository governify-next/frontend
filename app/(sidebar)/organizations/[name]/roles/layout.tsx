import {
  PageActions,
  PageContent,
  PageContentBody,
  PageContentHeader,
  PageDescription,
  PageHeading,
  PageTitle,
} from "@/components/page/page-content";
import { RolesAdminActions } from "./_components/admin-actions";

export default async function OrganizationRolesLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  return (
    <PageContent>
      <PageContentHeader>
        <PageHeading>
          <PageTitle>Roles</PageTitle>
          <PageDescription>
            Create and manage the roles you can assign to organization members.
          </PageDescription>
        </PageHeading>
        <PageActions>
          <RolesAdminActions orgName={decodeURIComponent(name)} />
        </PageActions>
      </PageContentHeader>
      <PageContentBody>{children}</PageContentBody>
    </PageContent>
  );
}

import {
  PageActions,
  PageContent,
  PageContentBody,
  PageContentHeader,
  PageDescription,
  PageHeading,
  PageTitle,
} from "@/components/page/page-content";
import { MembersAdminActions } from "./_components/admin-actions";

export default async function OrganizationMembersLayout({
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
          <PageTitle>Members</PageTitle>
          <PageDescription>
            Browse the members of the organization and the roles they have.
          </PageDescription>
        </PageHeading>
        <PageActions>
          <MembersAdminActions orgName={decodeURIComponent(name)} />
        </PageActions>
      </PageContentHeader>
      <PageContentBody>{children}</PageContentBody>
    </PageContent>
  );
}

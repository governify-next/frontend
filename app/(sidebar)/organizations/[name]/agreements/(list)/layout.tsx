import {
  PageActions,
  PageContent,
  PageContentBody,
  PageContentHeader,
  PageDescription,
  PageHeading,
  PageTitle,
} from "@/components/page/page-content";
import { AgreementsAdminActions } from "./_components/admin-actions";

export default async function OrganizationAgreementsLayout({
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
          <PageTitle>Agreements</PageTitle>
          <PageDescription>
            Browse organization agreements and dive into its versions.
          </PageDescription>
        </PageHeading>
        <PageActions>
          <AgreementsAdminActions orgName={decodeURIComponent(name)} />
        </PageActions>
      </PageContentHeader>
      <PageContentBody>{children}</PageContentBody>
    </PageContent>
  );
}

import {
  PageContent,
  PageContentBody,
  PageContentHeader,
  PageDescription,
  PageHeading,
  PageTitle,
} from "@/components/page/page-content";

export default function OrganizationScopesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageContent>
      <PageContentHeader>
        <PageHeading>
          <PageTitle>Scopes</PageTitle>
          <PageDescription>
            Browse and organize the folder structure of the organization.
          </PageDescription>
        </PageHeading>
      </PageContentHeader>
      <PageContentBody>{children}</PageContentBody>
    </PageContent>
  );
}

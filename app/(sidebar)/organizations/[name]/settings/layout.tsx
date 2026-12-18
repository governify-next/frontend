import {
  PageContent,
  PageContentBody,
  PageContentHeader,
  PageDescription,
  PageHeading,
  PageTitle,
} from "@/components/page/page-content";

export default function OrganizationSettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageContent>
      <PageContentHeader>
        <PageHeading>
          <PageTitle>Settings</PageTitle>
          <PageDescription>
            Update the organization details, manage invitations or delete it.
          </PageDescription>
        </PageHeading>
      </PageContentHeader>
      <PageContentBody>{children}</PageContentBody>
    </PageContent>
  );
}

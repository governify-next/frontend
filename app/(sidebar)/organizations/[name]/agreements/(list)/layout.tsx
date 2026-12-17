import { PageContent } from "@/components/page/page-content";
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
    <PageContent
      title="Agreements"
      description="Browse organization agreements and dive into its configurations."
      actions={<AgreementsAdminActions orgName={decodeURIComponent(name)} />}
    >
      {children}
    </PageContent>
  );
}

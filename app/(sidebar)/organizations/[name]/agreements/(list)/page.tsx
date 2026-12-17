import { getAgreementCollections } from "@/data/agreements/fetch";
import { isUserAdminOfOrganization } from "@/data/organizations/actions";
import { ErrorPage } from "@/components/errors";
import { AgreementsList } from "./list";

export default async function OrganizationAgreementsPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const orgName = decodeURIComponent(name);

  const [result, adminResult] = await Promise.all([
    getAgreementCollections(orgName),
    isUserAdminOfOrganization(orgName),
  ]);
  if (!result.ok) {
    return (
      <ErrorPage
        result={result}
        message="Something went wrong while loading the organization agreements."
      />
    );
  }

  return (
    <AgreementsList
      orgName={orgName}
      collections={result.data}
      isAdmin={adminResult.ok && adminResult.data.isAdmin}
    />
  );
}

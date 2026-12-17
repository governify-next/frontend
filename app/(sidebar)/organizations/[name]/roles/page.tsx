import { RolesList } from "./_components/list";
import { ErrorPage } from "@/components/errors";
import { getOrganizationRoles } from "@/data/organizations/actions";

export default async function OrganizationRolesPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const orgName = decodeURIComponent(name);

  const result = await getOrganizationRoles(orgName);

  if (!result.ok) {
    return (
      <ErrorPage
        result={result}
        message="Something went wrong while fetching organization roles."
      />
    );
  }

  return <RolesList orgName={orgName} roles={result.data} />;
}

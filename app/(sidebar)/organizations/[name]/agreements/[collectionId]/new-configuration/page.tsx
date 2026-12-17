import { SearchParams } from "nuqs/server";
import {
  getAgreementCollection,
  getAgreementTemplates,
} from "@/data/agreements/fetch";
import { getOrganization } from "@/data/organizations/fetch";
import { CollectionPermission } from "@/types/agreement";
import { ErrorPage } from "@/components/errors";
import { PageContent } from "@/components/page/page-content";
import {
  loadAgreementVersionSearchParams,
  serializeAgreementVersionSearchParams,
} from "../search-params";
import { NewVersionForm } from "./_components/new-configuration-form";
import { BackToAgreementButton } from "./_components/back-button";
import { loadNewVersionSearchParams } from "./search-params";

export default async function NewAgreementVersionPage({
  params,
  searchParams,
}: {
  params: Promise<{ name: string; collectionId: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { name, collectionId } = await params;
  const orgName = decodeURIComponent(name);
  const agreementPath = `/organizations/${name}/agreements/${collectionId}`;
  const agreementSearchParams = await loadAgreementVersionSearchParams(
    searchParams,
    `${agreementPath}/new-configuration`,
  );
  const { origin } = loadNewVersionSearchParams(await searchParams);

  const [collectionResult, templatesResult, organizationResult] =
    await Promise.all([
      getAgreementCollection(orgName, collectionId),
      getAgreementTemplates(orgName),
      getOrganization(orgName),
    ]);

  if (!collectionResult.ok) {
    return (
      <ErrorPage
        result={collectionResult}
        message="Something went wrong while loading the agreement."
      />
    );
  }

  if (
    !collectionResult.data.allowedActions[CollectionPermission.CREATE_VERSION]
  ) {
    return (
      <ErrorPage
        result={{
          ok: false,
          error: "Insufficient permissions",
          status: 403,
        }}
        message="You do not have permission to do that action."
      />
    );
  }

  if (!templatesResult.ok) {
    return (
      <ErrorPage
        result={templatesResult}
        message="Something went wrong while loading the agreement templates."
      />
    );
  }

  const collection = collectionResult.data;
  const backHref = serializeAgreementVersionSearchParams(
    agreementPath,
    agreementSearchParams,
  );
  const activeVersion = collection.agreementVersions.find(
    ({ versionNumber }) => versionNumber === collection.auditableVersionNumber,
  );

  return (
    <PageContent
      title="Create a new configuration"
      description="Follow the steps below to set up a new configuration of this agreement."
      className="flex-1"
      actions={
        <BackToAgreementButton
          href={
            origin === "list" ? `/organizations/${name}/agreements` : backHref
          }
          label={origin === "list" ? "Back to agreements" : "Back to agreement"}
        />
      }
    >
      <NewVersionForm
        orgName={orgName}
        scopeId={collection.scopeId}
        collectionId={collection._id}
        backHref={backHref}
        templates={templatesResult.data}
        orgId={organizationResult.ok ? organizationResult.data._id : null}
        currentTemplateId={activeVersion?.contract.agreementTemplateId ?? null}
      />
    </PageContent>
  );
}

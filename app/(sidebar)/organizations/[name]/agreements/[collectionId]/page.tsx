import {
  getAgreementCollection,
  getAgreementVersionByCollection,
  getAgreementVersionGrafanaDashboard,
  getAgreementVersionCompliance,
  getCollectionPermissions,
  getStateTasksForAgreementVersion,
} from "@/data/agreements/fetch";
import { getAgreementVersionState } from "@/data/agreements/actions";
import { getOrganization } from "@/data/organizations/fetch";
import { isUserAdminOfOrganization } from "@/data/organizations/actions";
import { ErrorPage } from "@/components/errors";
import { AgreementDetail } from "./detail";
import { loadAgreementVersionSearchParams } from "./search-params";
import { SearchParams } from "nuqs/server";
import { CalculationState, ITask } from "@/types/agreement";
import { getDefaultComplianceRange } from "@/lib/utils/validity";
import { getCurrentUser } from "@/lib/auth/session";
import { SystemRole } from "@/types/user";

export default async function AgreementDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ name: string; collectionId: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { name, collectionId } = await params;
  const orgName = decodeURIComponent(name);
  const {
    version: selectedVersion,
    from,
    to,
  } = await loadAgreementVersionSearchParams(
    searchParams,
    `/organizations/${name}/agreements/${collectionId}`,
  );

  const [collectionResult, organizationResult, adminResult, currentUserResult] =
    await Promise.all([
      getAgreementCollection(orgName, collectionId),
      getOrganization(orgName),
      isUserAdminOfOrganization(orgName),
      getCurrentUser(),
    ]);

  if (!collectionResult.ok) {
    return (
      <ErrorPage
        result={collectionResult}
        message="Something went wrong while loading the agreement."
      />
    );
  }

  if (collectionResult.data.agreementVersions.length === 0) {
    return (
      <ErrorPage
        result={{ ok: false, status: 404, error: "No configurations yet." }}
        message="Something went wrong while loading the agreement."
      />
    );
  }

  const collection = collectionResult.data;
  const versions = collection.agreementVersions;
  const version =
    versions.find((candidate) => candidate.versionNumber === selectedVersion) ??
    versions.find(
      (candidate) =>
        candidate.versionNumber === collection.auditableVersionNumber,
    ) ??
    versions.reduce((max, candidate) =>
      candidate.versionNumber > max.versionNumber ? candidate : max,
    );

  const [
    stateTasksResult,
    agreementFullVersionResult,
    permissionsResult,
    grafanaDashboardResult,
  ] = await Promise.all([
    getStateTasksForAgreementVersion(
      orgName,
      collection.scopeId,
      collection._id,
      version.versionNumber,
    ),
    getAgreementVersionByCollection(
      orgName,
      collection.scopeId,
      collection._id,
      version.versionNumber,
    ),
    adminResult.ok && adminResult.data.isAdmin
      ? getCollectionPermissions(orgName, collection._id)
      : null,
    getAgreementVersionGrafanaDashboard(
      orgName,
      collection.scopeId,
      collection._id,
      version.versionNumber,
    ),
  ]);

  if (!stateTasksResult.ok) {
    return (
      <ErrorPage
        result={stateTasksResult}
        message="There was an error while loading the state tasks."
      />
    );
  }

  const getCalculationState = (stateTasks: ITask[]) => {
    if (stateTasks.length === 0 || stateTasks.every((task) => !task.enabled)) {
      return CalculationState.NO_TASKS;
    }
    if (stateTasks.every((task) => task.enabled)) {
      return CalculationState.ALL_TASKS_ENABLED;
    }
    return CalculationState.SOME_TASKS_DISABLED;
  };

  const calculationState = getCalculationState(stateTasksResult.data);

  if (!agreementFullVersionResult.ok) {
    return (
      <ErrorPage
        result={agreementFullVersionResult}
        message="Something went wrong while loading the agreement configuration."
      />
    );
  }

  const range = from && to ? { from, to } : getDefaultComplianceRange();

  const compliance = getAgreementVersionCompliance(
    agreementFullVersionResult.data.contract.signatures,
    range.from,
    range.to,
  );

  return (
    <AgreementDetail
      orgName={orgName}
      collection={collectionResult.data}
      calculationState={calculationState}
      version={agreementFullVersionResult.data}
      range={range}
      compliance={compliance}
      getState={getAgreementVersionState.bind(
        null,
        orgName,
        collection.scopeId,
        collection._id,
        version.versionNumber,
      )}
      roles={organizationResult.ok ? organizationResult.data.roles : []}
      permissions={permissionsResult?.ok ? permissionsResult.data : null}
      grafanaUrl={
        grafanaDashboardResult.ok
          ? grafanaDashboardResult.data.grafanaUrl
          : null
      }
      showIdentifiers={
        currentUserResult.ok &&
        [SystemRole.ADMIN, SystemRole.SUPERADMIN].includes(
          currentUserResult.data.systemRole,
        )
      }
    />
  );
}

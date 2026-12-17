"use server";

import { bootEnv } from "@/lib/bootConfig";
import { apiFetcher, type Result } from "@/lib/utils/fetcher";
import {
  IAgreementCollection,
  IAgreementCollectionPayload,
  IAgreementVersionPayload,
  ICollectionPermissions,
  IExpandedGuarantee,
  ITask,
} from "@/types/agreement";
import { IComplianceState } from "@/types/compliance";
import { getScopes } from "@/data/scopes/fetch";

export const toggleAutomaticTrackingForVersion = async (
  enabled: boolean,
  orgName: string,
  scopeId: string,
  collectionId: string,
  versionNumber: number,
): Promise<Result<ITask[]>> => {
  const tasksUrl = `${bootEnv.REGISTRY_SERVICE_URL}/api/v1/organizations/${encodeURIComponent(orgName)}/scopes/${encodeURIComponent(scopeId)}/agreementCollections/${encodeURIComponent(collectionId)}/agreementVersions/${versionNumber}/tasks/states`;
  const consolidatedResult = await apiFetcher<ITask[]>(
    `${tasksUrl}/consolidated?enabled=${enabled}`,
    { method: "POST" },
  );
  const evolutiveResult = await apiFetcher<ITask[]>(
    `${tasksUrl}/evolutive?enabled=${enabled}`,
    { method: "POST" },
  );
  // Attempt every task group, including on stop; surface partial failures to the UI.
  if (!consolidatedResult.ok) return consolidatedResult;
  if (!evolutiveResult.ok) return evolutiveResult;
  return {
    ok: true,
    data: [...consolidatedResult.data, ...evolutiveResult.data],
  };
};

export const createAgreementCollection = async (
  orgName: string,
  payload: IAgreementCollectionPayload,
): Promise<Result<IAgreementCollection>> => {
  const scopesResult = await getScopes(orgName);
  if (!scopesResult.ok) return scopesResult;

  const rootScope = scopesResult.data[0];
  if (!rootScope) {
    return {
      ok: false,
      error: "The organization needs a scope before creating agreements.",
      status: 400,
    };
  }

  return await apiFetcher<IAgreementCollection>(
    `${bootEnv.REGISTRY_SERVICE_URL}/api/v1/organizations/${encodeURIComponent(orgName)}/scopes/${encodeURIComponent(rootScope._id)}/agreementCollections`,
    { method: "POST", body: { ...payload, fields: [] } },
  );
};

export const updateAgreementCollection = async (
  orgName: string,
  collectionId: string,
  auditableVersion: number | null,
  payload: IAgreementCollectionPayload,
) => {
  return await apiFetcher<IAgreementCollection>(
    `${bootEnv.REGISTRY_SERVICE_URL}/api/v1/organizations/${orgName}/agreementCollections/${collectionId}`,
    {
      method: "PUT",
      body: {
        ...payload,
        fields: [],
        auditableVersionNumber: auditableVersion,
      },
    },
  );
};

export const terminateAgreementVersion = async (
  orgName: string,
  scopeId: string,
  collectionId: string,
) => {
  return await apiFetcher<IAgreementCollection>(
    `${bootEnv.REGISTRY_SERVICE_URL}/api/v1/organizations/${orgName}/scopes/${scopeId}/agreementCollections/${collectionId}/agreementVersions/activeVersion/terminate`,
    { method: "POST", body: { earlyTermination: new Date().toISOString() } },
  );
};

export const generateStatesForVersion = async (
  orgName: string,
  scopeId: string,
  collectionId: string,
  versionNumber: number,
  data: { startDate: Date; endDate: Date; replaceExisting: boolean },
) => {
  const { replaceExisting, ...dates } = data;
  return await apiFetcher<void>(
    `${bootEnv.REGISTRY_SERVICE_URL}/api/v1/organizations/${orgName}/scopes/${scopeId}/agreementCollections/${collectionId}/agreementVersions/${versionNumber}/states/consolidated/generate`,
    {
      method: "POST",
      body: {
        ...dates,
        temporalMode: "REPLAY",
        ifExists: replaceExisting ? "REPLACE" : "KEEP",
      },
    },
  );
};

export const getAgreementVersionState = async (
  orgName: string,
  scopeId: string,
  collectionId: string,
  versionNumber: number,
  stateId: string,
) => {
  return await apiFetcher<IComplianceState>(
    `${bootEnv.REGISTRY_SERVICE_URL}/api/v1/organizations/${encodeURIComponent(orgName)}/scopes/${encodeURIComponent(scopeId)}/agreementCollections/${encodeURIComponent(collectionId)}/agreementVersions/${versionNumber}/states/${encodeURIComponent(stateId)}`,
    { method: "GET" },
  );
};

export const getCollectionPermissions = async (
  orgName: string,
  collectionId: string,
) => {
  return await apiFetcher<ICollectionPermissions>(
    `${bootEnv.REGISTRY_SERVICE_URL}/api/v1/organizations/${encodeURIComponent(orgName)}/agreementCollections/${encodeURIComponent(collectionId)}/permissions`,
    { method: "GET" },
  );
};

export const updateCollectionPermissions = async (
  orgName: string,
  collectionId: string,
  permissions: ICollectionPermissions,
) => {
  return await apiFetcher<ICollectionPermissions>(
    `${bootEnv.REGISTRY_SERVICE_URL}/api/v1/organizations/${encodeURIComponent(orgName)}/agreementCollections/${encodeURIComponent(collectionId)}/permissions`,
    { method: "PUT", body: permissions },
  );
};

export const getExpandedAgreementTemplate = async (
  orgId: string,
  agreementTemplateId: string,
) => {
  return await apiFetcher<{ guarantees: IExpandedGuarantee[] }>(
    `${bootEnv.REGISTRY_SERVICE_URL}/api/v1/organizations/${encodeURIComponent(orgId)}/agreementTemplates/${encodeURIComponent(agreementTemplateId)}?expand=true`,
    { method: "GET" },
  );
};

export const createAgreementVersion = async (
  orgName: string,
  scopeId: string,
  collectionId: string,
  payload: IAgreementVersionPayload,
) => {
  return await apiFetcher<{ versionNumber: number }>(
    `${bootEnv.REGISTRY_SERVICE_URL}/api/v1/organizations/${encodeURIComponent(orgName)}/scopes/${encodeURIComponent(scopeId)}/agreementCollections/${encodeURIComponent(collectionId)}/agreementVersions`,
    { method: "POST", body: payload },
  );
};

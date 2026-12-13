export interface IWindow {
  period: {
    unit: string;
    value: number;
  }[];
  anchorDate: Date;
}

export interface IInfo {
  title: string;
  description: string;
  example: string;
}

export interface IGuarantee {
  name: string;
  info: IInfo;
  numericExpression: string;
  comparator: string;
  threshold: number;
  window: IWindow;
  evolutiveWindow: IWindow | null;
  metrics: IMetric[];
}

export interface IMetric {
  metricName: string;
  info: IInfo;
  metricConfig: {
    event: {
      eventId: string;
      fetcherConfigs: {
        fetcherId: string;
        fetcherConfig: Record<string, unknown>;
      }[];
      processConfig: Record<string, unknown>;
    };
    aggregation: {
      aggregatorType: string;
      aggregatorConfig: Record<string, unknown>;
    };
  };
}

export interface ISignature {
  signatureId: string;
  visualizationConfig: {
    label: string;
  };
  guarantee: IGuarantee;
}

export interface IAgreementVersion {
  versionNumber: number;
  contract: {
    agreementTemplateId: string;
    agreementTemplateName: string;
    validity: {
      timezone: string;
      initial: Date;
      end: Date;
      earlyTermination: Date | null;
    };
    signatures: ISignature[];
  };
}

export interface IAgreementCollection {
  _id: string;
  name: string;
  displayName: string;
  description: string;
  scopeId: string;
  auditableVersionNumber: number | null;
  agreementVersions: IAgreementVersion[];
}

export enum CollectionPermission {
  VIEW = "collection:view",
  AUTO_TRACKING = "collection:auto-tracking",
  TRACK_PERIOD = "collection:track-period",
  TERMINATE_VERSION = "version:terminate",
  EDIT = "collection:edit",
  VIEW_EVOLUTIVE = "collection:view-evolutive",
  DELETE = "collection:delete",
}

export type ICollectionPermissions = Record<CollectionPermission, string[]>;

export interface IAgreementCollectionWithActions extends IAgreementCollection {
  allowedActions: Record<CollectionPermission, boolean>;
}

export interface ITask {
  _id: string;
  script: string;
  inputArgs: Record<string, unknown>;
  type: "IMMEDIATE" | "PROGRAMMED" | "RECURRING";
  enabled: boolean;
  startDate: Date;
  endDate: Date;
  anchorDate: Date;
  interval: number;
}

export enum CalculationState {
  NO_TASKS = "NO_TASKS",
  ALL_TASKS_ENABLED = "ALL_TASKS_ENABLED",
  SOME_TASKS_DISABLED = "SOME_TASKS_DISABLED",
}

export type IAgreementCollectionPayload = Pick<
  IAgreementCollection,
  "name" | "displayName" | "description"
>;

export interface IAgreementTemplate {
  _id: string;
  name: string;
  displayName: string;
  description: string;
  orgId: string;
  isPublic: boolean;
}

export interface IConfigSchemaProperty {
  type?: string;
  format?: string;
  enum?: string[];
  items?: { type?: string };
  default?: unknown;
}

export interface IConfigSchema {
  properties?: Record<string, IConfigSchemaProperty>;
  required?: string[];
}

export interface IExpandedGuarantee {
  guaranteeTemplateName: string;
  info: IInfo;
  metrics: {
    metricName: string;
    info: IInfo;
    event: {
      eventId: string;
      info: IInfo;
      fetcherConfigs: {
        fetcherId: string;
        info: IInfo;
        fetcherConfig: IConfigSchema;
      }[];
      processConfig: IConfigSchema;
    };
  }[];
}

export interface IAgreementVersionPayload {
  contract: {
    agreementTemplateId: string;
    validity: { timezone: string; initial: string; end: string };
  };
  signatures: {
    guaranteeName: string;
    visualizationConfig: { label: string };
    metrics: {
      metricName: string;
      fetcherConfigs: {
        fetcherId: string;
        fetcherConfig: Record<string, unknown>;
      }[];
      processConfig: Record<string, unknown>;
    }[];
  }[];
}

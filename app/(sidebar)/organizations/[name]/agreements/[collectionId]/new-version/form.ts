import { formOptions } from "@tanstack/react-form";
import { validateDateRange } from "@/components/date/date-range-inputs";
import {
  IAgreementVersionPayload,
  IConfigSchema,
  IConfigSchemaProperty,
  IExpandedGuarantee,
} from "@/types/agreement";

export interface IConfigurationFormValue {
  guaranteeName: string;
  label: string;
  processConfigs: Record<string, Record<string, string>>;
}

export const newVersionFormOptions = formOptions({
  defaultValues: {
    validity: { from: "", to: "", timezone: "" },
    fetcherConfigs: {} as Record<string, Record<string, string>>,
    configurations: [] as IConfigurationFormValue[],
  },
});

export const VALIDITY_LABELS = { from: "Start", to: "End" };

export const getValidity = ({
  from,
  to,
  timezone,
}: {
  from: string;
  to: string;
  timezone: string;
}) => {
  const { range, errors } = validateDateRange(
    { from, to },
    { labels: VALIDITY_LABELS, timezone },
  );
  const endError =
    range && range.to <= new Date()
      ? `"${VALIDITY_LABELS.to}" must be in the future`
      : null;
  return {
    errors: { from: errors.from, to: errors.to ?? endError },
    range: endError ? null : range,
  };
};

export const getFieldKind = (property: IConfigSchemaProperty) => {
  if (property.enum) return "enum";
  if (property.type === "array" && property.items?.type === "string")
    return "list";
  if (property.type === "integer" || property.type === "number")
    return "number";
  if (property.type === "string")
    return property.format === "date-time" ? "date-time" : "text";
  return "json";
};

export const hasProperties = (schema: IConfigSchema) =>
  Object.keys(schema.properties ?? {}).length > 0;

const getDefaultConfig = (schema: IConfigSchema) =>
  Object.fromEntries(
    Object.entries(schema.properties ?? {}).map(([key, property]) => [
      key,
      property.default === undefined
        ? ""
        : getFieldKind(property) === "json"
          ? JSON.stringify(property.default)
          : String(property.default),
    ]),
  );

const parseConfig = (schema: IConfigSchema, config: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(schema.properties ?? {}).flatMap(([key, property]) => {
      const value = config[key]?.trim() ?? "";
      if (!value) return [];
      switch (getFieldKind(property)) {
        case "number":
          return [[key, Number(value)]];
        case "list":
          return [
            [
              key,
              value
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
            ],
          ];
        case "date-time":
          return [[key, new Date(value).toISOString()]];
        case "json":
          return [[key, JSON.parse(value)]];
        default:
          return [[key, value]];
      }
    }),
  );

export const getFetchers = (guarantees: IExpandedGuarantee[]) => [
  ...new Map(
    guarantees
      .flatMap(({ metrics }) =>
        metrics.flatMap(({ event }) => event.fetcherConfigs),
      )
      .map((fetcher) => [fetcher.fetcherId, fetcher]),
  ).values(),
];

export const createFetcherConfigs = (guarantees: IExpandedGuarantee[]) =>
  Object.fromEntries(
    getFetchers(guarantees).map(({ fetcherId, fetcherConfig }) => [
      fetcherId,
      getDefaultConfig(fetcherConfig),
    ]),
  );

export const createEmptyConfiguration = (
  guarantee: IExpandedGuarantee,
): IConfigurationFormValue => ({
  guaranteeName: guarantee.guaranteeTemplateName,
  label: "",
  processConfigs: Object.fromEntries(
    guarantee.metrics.map(({ metricName, event }) => [
      metricName,
      getDefaultConfig(event.processConfig),
    ]),
  ),
});

export const toVersionPayload = (
  values: typeof newVersionFormOptions.defaultValues,
  template: { id: string; guarantees: IExpandedGuarantee[] },
  validity: { from: Date; to: Date },
): IAgreementVersionPayload => ({
  contract: {
    agreementTemplateId: template.id,
    validity: {
      timezone: values.validity.timezone,
      initial: validity.from.toISOString(),
      end: validity.to.toISOString(),
    },
  },
  signatures: template.guarantees.flatMap((guarantee) =>
    values.configurations
      .filter(
        ({ guaranteeName }) =>
          guaranteeName === guarantee.guaranteeTemplateName,
      )
      .map((configuration) => ({
        guaranteeName: configuration.guaranteeName,
        visualizationConfig: { label: configuration.label.trim() },
        metrics: guarantee.metrics.map(({ metricName, event }) => ({
          metricName,
          fetcherConfigs: event.fetcherConfigs.map(
            ({ fetcherId, fetcherConfig }) => ({
              fetcherId,
              fetcherConfig: parseConfig(
                fetcherConfig,
                values.fetcherConfigs[fetcherId],
              ),
            }),
          ),
          processConfig: parseConfig(
            event.processConfig,
            configuration.processConfigs[metricName],
          ),
        })),
      })),
  ),
});

export const DATA_SOURCES_SECTION_ID = "dataSources";

export const hasDataSourcesSection = (guarantees: IExpandedGuarantee[]) =>
  getFetchers(guarantees).some(({ fetcherConfig }) =>
    hasProperties(fetcherConfig),
  );

export const getSectionIds = (guarantees: IExpandedGuarantee[]) => [
  ...(hasDataSourcesSection(guarantees) ? [DATA_SOURCES_SECTION_ID] : []),
  ...guarantees.map(({ guaranteeTemplateName }) => guaranteeTemplateName),
];

const hasErrors = (
  fieldMeta: Record<string, { errors: unknown[] } | undefined>,
  prefix: string,
) =>
  Object.entries(fieldMeta).some(
    ([fieldName, meta]) => fieldName.startsWith(prefix) && meta?.errors.length,
  );

export const getInvalidSections = (
  fieldMeta: Record<string, { errors: unknown[] } | undefined>,
  configurations: IConfigurationFormValue[],
) =>
  new Set([
    ...(hasErrors(fieldMeta, "fetcherConfigs.")
      ? [DATA_SOURCES_SECTION_ID]
      : []),
    ...configurations
      .filter((_, index) => hasErrors(fieldMeta, `configurations[${index}].`))
      .map(({ guaranteeName }) => guaranteeName),
  ]);

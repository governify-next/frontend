"use client";

import { withForm } from "@/components/form";
import { IExpandedGuarantee } from "@/types/agreement";
import { getFetchers, hasProperties, newVersionFormOptions } from "../form";
import { ConfigCard, ConfigSection } from "./config-layout";
import { ConfigFields } from "./config-fields";

export const DataSourcesSection = withForm({
  ...newVersionFormOptions,
  props: {
    guarantees: [] as IExpandedGuarantee[],
    hidden: false,
  },
  render: function Render({ form, guarantees, hidden }) {
    return (
      <ConfigSection
        hidden={hidden}
        title="Data sources"
        description="Configure how the data of every guarantee is fetched from each source."
      >
        <form.Subscribe selector={(state) => state.values.configurations}>
          {(configurations) => {
            const usedFetcherIds = new Set(
              getFetchers(
                guarantees.filter(({ guaranteeTemplateName }) =>
                  configurations.some(
                    ({ guaranteeName }) =>
                      guaranteeName === guaranteeTemplateName,
                  ),
                ),
              ).map(({ fetcherId }) => fetcherId),
            );

            return getFetchers(guarantees)
              .filter(({ fetcherConfig }) => hasProperties(fetcherConfig))
              .map(({ fetcherId, fetcherConfig, info }) => (
                <ConfigCard
                  key={fetcherId}
                  header={
                    <div className="flex flex-col gap-0.5 py-1.5">
                      <span className="text-section-title">{info.title}</span>
                      {info.description && (
                        <span className="text-xs text-muted-foreground">
                          {info.description}
                        </span>
                      )}
                    </div>
                  }
                >
                  <ConfigFields
                    form={form}
                    schema={fetcherConfig}
                    path={`fetcherConfigs.${fetcherId}`}
                    enforceRequired={usedFetcherIds.has(fetcherId)}
                  />
                </ConfigCard>
              ));
          }}
        </form.Subscribe>
      </ConfigSection>
    );
  },
});

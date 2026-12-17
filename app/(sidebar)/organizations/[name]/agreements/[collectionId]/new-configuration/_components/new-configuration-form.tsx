"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { addYears, endOfDay, format, startOfDay } from "date-fns";
import { FilePlus, FileText, Replace } from "lucide-react";
import { useAppForm } from "@/components/form";
import { DateRangeInputs } from "@/components/date/date-range-inputs";
import {
  createAgreementVersion,
  getExpandedAgreementTemplate,
  toggleAutomaticTrackingForVersion,
} from "@/data/agreements/actions";
import {
  IAgreementTemplate,
  IAgreementVersionPayload,
  IExpandedGuarantee,
} from "@/types/agreement";
import { EXPAND_DATE_TIME_FORMAT } from "@/lib/utils/formatter";
import { cn } from "@/lib/utils/cn";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { serializeAgreementVersionSearchParams } from "../../search-params";
import {
  DATA_SOURCES_SECTION_ID,
  VALIDITY_LABELS,
  createEmptyConfiguration,
  createFetcherConfigs,
  getInvalidSections,
  getSectionIds,
  getValidity,
  newVersionFormOptions,
  toVersionPayload,
} from "../form";
import { FormSection } from "./form-section";
import { TemplateCombobox } from "./template-combobox";
import { TimezoneCombobox } from "./timezone-combobox";
import { NewVersionSectionNav } from "./new-configuration-section-nav";
import { DataSourcesSection } from "./data-sources-section";
import { GuaranteeSection } from "./guarantee-section";

export function NewVersionForm({
  orgName,
  scopeId,
  collectionId,
  backHref,
  templates,
  orgId,
  currentTemplateId,
}: {
  orgName: string;
  scopeId: string;
  collectionId: string;
  backHref: string;
  templates: IAgreementTemplate[];
  orgId: string | null;
  currentTemplateId: string | null;
}) {
  const router = useRouter();
  const [template, setTemplate] = useState<{
    id: string;
    guarantees: IExpandedGuarantee[];
  } | null>(null);
  const [pendingTemplate, setPendingTemplate] =
    useState<IAgreementTemplate | null>(null);
  const [payload, setPayload] = useState<IAgreementVersionPayload | null>(null);
  const [activeSection, setActiveSection] = useState("");
  const configurationSectionRef = useRef<HTMLDivElement>(null);
  const [isLoadingTemplate, startLoadingTemplate] = useTransition();
  const [isCreating, startCreating] = useTransition();

  useEffect(() => {
    if (template)
      configurationSectionRef.current?.scrollIntoView({
        block: "start",
        behavior: "smooth",
      });
  }, [template]);

  const form = useAppForm({
    ...newVersionFormOptions,
    defaultValues: {
      ...newVersionFormOptions.defaultValues,
      validity: {
        from: format(startOfDay(new Date()), EXPAND_DATE_TIME_FORMAT),
        to: format(endOfDay(addYears(new Date(), 1)), EXPAND_DATE_TIME_FORMAT),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
    },
    onSubmitInvalid: ({ value, formApi }) => {
      if (!template) return;
      const invalidSections = getInvalidSections(
        formApi.state.fieldMeta,
        value.configurations,
      );
      const firstInvalidSection = getSectionIds(template.guarantees).find(
        (sectionId) => invalidSections.has(sectionId),
      );
      if (firstInvalidSection) setActiveSection(firstInvalidSection);
    },
    onSubmit: ({ value }) => {
      const { range } = getValidity(value.validity);
      if (template && range)
        setPayload(toVersionPayload(value, template, range));
    },
  });

  const createVersion = (versionPayload: IAgreementVersionPayload) =>
    startCreating(async () => {
      const result = await createAgreementVersion(
        orgName,
        scopeId,
        collectionId,
        versionPayload,
      );
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      const { versionNumber } = result.data;
      const trackingResult = await toggleAutomaticTrackingForVersion(
        true,
        orgName,
        scopeId,
        collectionId,
        versionNumber,
      );
      if (trackingResult.ok) {
        toast.success(
          `Configuration ${versionNumber} created and tracking started.`,
        );
      } else {
        toast.error(
          `Configuration ${versionNumber} created, but tracking couldn't be started.`,
        );
      }
      startCreating(() =>
        router.replace(
          serializeAgreementVersionSearchParams(backHref, {
            version: versionNumber,
            from: null,
            to: null,
          }),
        ),
      );
    });

  const selectTemplate = (selectedTemplate: IAgreementTemplate) =>
    startLoadingTemplate(async () => {
      const result = await getExpandedAgreementTemplate(
        selectedTemplate.orgId,
        selectedTemplate._id,
      );
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      const { guarantees } = result.data;
      startLoadingTemplate(() => {
        setTemplate({ id: selectedTemplate._id, guarantees });
        form.setFieldValue("fetcherConfigs", createFetcherConfigs(guarantees));
        form.setFieldValue(
          "configurations",
          guarantees.map(createEmptyConfiguration),
        );
        setActiveSection(getSectionIds(guarantees)[0] ?? "");
      });
    });

  return (
    <>
      <form
        id="new-configuration-form"
        className="flex flex-1 flex-col gap-6"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FormSection
          step={1}
          title="Template and validity"
          description="Choose the template and validity period that this configuration will be created with."
          className="shrink-0"
        >
          <Card size="sm" className="gap-4 bg-muted/40 px-4 shadow-none">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1.55fr)_auto] lg:items-start">
              <TemplateCombobox
                label="Template"
                value={template?.id ?? null}
                templates={templates}
                orgId={orgId}
                currentTemplateId={currentTemplateId}
                disabled={isLoadingTemplate}
                onSelect={(selectedTemplate) => {
                  if (selectedTemplate._id === template?.id) return;
                  if (template) setPendingTemplate(selectedTemplate);
                  else selectTemplate(selectedTemplate);
                }}
              />
              <form.Subscribe selector={(state) => state.values.validity}>
                {(validity) => (
                  <DateRangeInputs
                    id="new-configuration-validity"
                    className="grid sm:grid-cols-2"
                    value={validity}
                    errors={getValidity(validity).errors}
                    labels={VALIDITY_LABELS}
                    onChange={(range) =>
                      form.setFieldValue("validity", { ...validity, ...range })
                    }
                  />
                )}
              </form.Subscribe>
              <form.AppField name="validity.timezone">
                {() => <TimezoneCombobox label="Timezone" />}
              </form.AppField>
            </div>
          </Card>
        </FormSection>

        <div
          ref={configurationSectionRef}
          className={cn(
            "flex flex-1 flex-col gap-6",
            template &&
              "md:h-[calc(100svh-8rem-1px)] md:min-h-[28rem] md:flex-none",
          )}
        >
          <FormSection
            step={2}
            title="Configuration"
            description="Set up the data sources and configure how the agreement will be tracked."
            disabled={!template}
            className="min-h-0 flex-1"
          >
            {isLoadingTemplate ? (
              <div className="flex min-h-48 flex-1 items-center justify-center gap-2 rounded-lg border text-muted-foreground">
                <Spinner />
                Loading the template guarantees...
              </div>
            ) : template ? (
              <div className="flex min-h-0 flex-1 flex-col rounded-lg border md:flex-row">
                <aside className="flex shrink-0 flex-col bg-muted/40 max-md:rounded-t-lg max-md:border-b md:w-88 md:rounded-l-lg md:border-r">
                  <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-2 max-md:max-h-48">
                    <form.Subscribe
                      selector={(state) =>
                        [state.values.configurations, state.fieldMeta] as const
                      }
                    >
                      {([configurations, fieldMeta]) => (
                        <NewVersionSectionNav
                          guarantees={template.guarantees}
                          configurations={configurations}
                          invalidSections={getInvalidSections(
                            fieldMeta,
                            configurations,
                          )}
                          activeSection={activeSection}
                          onSelect={setActiveSection}
                        />
                      )}
                    </form.Subscribe>
                  </div>
                </aside>
                <div className="flex min-h-0 min-w-0 flex-1 flex-col px-4 pb-4 md:overflow-y-auto">
                  <DataSourcesSection
                    form={form}
                    guarantees={template.guarantees}
                    hidden={activeSection !== DATA_SOURCES_SECTION_ID}
                  />
                  {template.guarantees.map((guarantee) => (
                    <GuaranteeSection
                      key={guarantee.guaranteeTemplateName}
                      form={form}
                      guarantee={guarantee}
                      hidden={activeSection !== guarantee.guaranteeTemplateName}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <Empty className="border">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <FileText />
                  </EmptyMedia>
                  <EmptyTitle>No template selected</EmptyTitle>
                  <EmptyDescription>
                    Choose a template to load its data and configure how it is
                    tracked.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            )}
          </FormSection>

          <div className="sticky bottom-0 z-10 flex shrink-0 flex-col-reverse gap-2 border-t bg-background py-4 sm:flex-row sm:items-center sm:justify-between">
            <form.Subscribe
              selector={(state) =>
                [state.values.configurations, state.values.validity] as const
              }
            >
              {([configurations, validity]) => (
                <>
                  <span className="text-muted-foreground">
                    {template &&
                      `${new Set(configurations.map(({ guaranteeName }) => guaranteeName)).size} of ${template.guarantees.length} guarantees tracked`}
                  </span>
                  <form.AppForm>
                    <form.SubmitButton
                      label="Create configuration"
                      formId="new-configuration-form"
                      pending={isCreating}
                      disabled={
                        isLoadingTemplate ||
                        configurations.length === 0 ||
                        !getValidity(validity).range
                      }
                    />
                  </form.AppForm>
                </>
              )}
            </form.Subscribe>
          </div>
        </div>
      </form>
      <ConfirmDialog
        open={pendingTemplate !== null}
        onOpenChange={() => setPendingTemplate(null)}
        title="Change the template?"
        icon={<Replace />}
        description="The configuration of the current template will be discarded."
        onConfirm={() => pendingTemplate && selectTemplate(pendingTemplate)}
        confirmText="Change"
      />
      <ConfirmDialog
        open={payload !== null}
        onOpenChange={() => setPayload(null)}
        title="Create the new configuration?"
        icon={<FilePlus />}
        description="The configuration will be created with the current settings."
        onConfirm={() => payload && createVersion(payload)}
        confirmText="Create"
        variant="default"
      />
    </>
  );
}

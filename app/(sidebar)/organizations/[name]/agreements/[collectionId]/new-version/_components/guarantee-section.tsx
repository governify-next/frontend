"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { withForm } from "@/components/form";
import { IExpandedGuarantee } from "@/types/agreement";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  createEmptyConfiguration,
  hasProperties,
  newVersionFormOptions,
} from "../form";
import { ConfigCard, ConfigSection } from "./config-layout";
import { ConfigFields } from "./config-fields";

export const GuaranteeSection = withForm({
  ...newVersionFormOptions,
  props: {
    guarantee: {} as IExpandedGuarantee,
    hidden: false,
  },
  render: function Render({ form, guarantee, hidden }) {
    return (
      <form.Field name="configurations" mode="array">
        {(configurationsField) => {
          const configurationIndexes = configurationsField.state.value.flatMap(
            ({ guaranteeName }, index) =>
              guaranteeName === guarantee.guaranteeTemplateName ? [index] : [],
          );

          return (
            <ConfigSection
              hidden={hidden}
              title={guarantee.info.title}
              description={guarantee.info.description}
              action={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    configurationsField.pushValue(
                      createEmptyConfiguration(guarantee),
                    )
                  }
                >
                  <Plus />
                  Add configuration
                </Button>
              }
            >
              {configurationIndexes.length === 0 && (
                <p className="text-muted-foreground">
                  No configurations. This guarantee won&apos;t be tracked in
                  this version.
                </p>
              )}
              {configurationIndexes.map((configurationIndex) => (
                <ConfigCard
                  key={configurationIndex}
                  header={
                    <form.Field
                      name={`configurations[${configurationIndex}].label`}
                      validators={{
                        onSubmit: ({ value }) =>
                          value.trim()
                            ? undefined
                            : { message: "Name is required." },
                      }}
                    >
                      {(field) => {
                        const isInvalid =
                          field.state.meta.isTouched &&
                          !field.state.meta.isValid;
                        return (
                          <div className="flex flex-col gap-1">
                            <label className="group/name -ml-2 flex w-fit max-w-full items-center gap-1.5">
                              <Input
                                id={field.name}
                                name={field.name}
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(e) =>
                                  field.handleChange(e.target.value)
                                }
                                aria-label="Configuration name"
                                aria-invalid={isInvalid}
                                aria-required
                                autoComplete="off"
                                placeholder="Team or member name"
                                className="h-8 w-auto max-w-full field-sizing-content border-transparent bg-transparent px-2 text-section-title shadow-none hover:border-input md:text-section-title dark:bg-transparent"
                              />
                              <Pencil className="size-3.5 shrink-0 text-muted-foreground group-focus-within/name:hidden" />
                            </label>
                            {isInvalid && (
                              <FieldError errors={field.state.meta.errors} />
                            )}
                          </div>
                        );
                      }}
                    </form.Field>
                  }
                  action={
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Remove configuration"
                      onClick={() =>
                        configurationsField.removeValue(configurationIndex)
                      }
                      className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive dark:hover:bg-destructive/20"
                    >
                      <Trash2 />
                    </Button>
                  }
                >
                  <div className="flex flex-col gap-4 *:not-first:border-t *:not-first:pt-4">
                    {guarantee.metrics.map(({ metricName, info, event }) => (
                      <div key={metricName} className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <span className="text-xs font-medium text-muted-foreground uppercase">
                            {info.title}
                          </span>
                          {info.description && (
                            <span className="text-xs text-muted-foreground">
                              {info.description}
                            </span>
                          )}
                        </div>
                        {hasProperties(event.processConfig) ? (
                          <ConfigFields
                            form={form}
                            schema={event.processConfig}
                            path={`configurations[${configurationIndex}].processConfigs.${metricName}`}
                            enforceRequired
                          />
                        ) : (
                          <span className="text-muted-foreground">
                            No filters
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </ConfigCard>
              ))}
            </ConfigSection>
          );
        }}
      </form.Field>
    );
  },
});

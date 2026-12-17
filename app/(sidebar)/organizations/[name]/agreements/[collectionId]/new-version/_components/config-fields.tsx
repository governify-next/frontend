"use client";

import { withForm } from "@/components/form";
import { IConfigSchema } from "@/types/agreement";
import { getFieldKind, newVersionFormOptions } from "../form";

const isJson = (value: string) => {
  try {
    JSON.parse(value);
    return true;
  } catch {
    return false;
  }
};

export const ConfigFields = withForm({
  ...newVersionFormOptions,
  props: {
    schema: {} as IConfigSchema,
    path: "" as
      | `fetcherConfigs.${string}`
      | `configurations[${number}].processConfigs.${string}`,
    enforceRequired: true,
  },
  render: function Render({ form, schema, path, enforceRequired }) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(schema.properties ?? {}).map(([key, property]) => {
          const kind = getFieldKind(property);
          const required = schema.required?.includes(key) ?? false;

          return (
            <form.AppField
              key={key}
              name={`${path}.${key}` as const}
              validators={{
                onSubmit: ({ value }) =>
                  required && enforceRequired && !value.trim()
                    ? { message: `${key} is required.` }
                    : kind === "json" && value.trim() && !isJson(value)
                      ? { message: `${key} must be valid JSON.` }
                      : undefined,
              }}
            >
              {(field) =>
                kind === "enum" ? (
                  <field.SelectField
                    label={key}
                    required={required}
                    placeholder="Select a value"
                    options={(property.enum ?? []).map((option) => ({
                      value: option,
                      label: option,
                    }))}
                  />
                ) : kind === "json" ? (
                  <field.TextareaField
                    label={key}
                    required={required}
                    placeholder="JSON"
                  />
                ) : (
                  <field.TextField
                    label={key}
                    required={required}
                    type={
                      kind === "number"
                        ? "number"
                        : kind === "date-time"
                          ? "datetime-local"
                          : "text"
                    }
                    placeholder={
                      kind === "list" ? "Comma-separated values" : undefined
                    }
                  />
                )
              }
            </form.AppField>
          );
        })}
      </div>
    );
  },
});

"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { FileText, Pencil, Plus, X } from "lucide-react";

import { useAppForm } from "@/components/form";
import { useFieldContext } from "@/components/form/context";
import { scopeConfigSchema } from "@/schemas/scope";
import { ConfigRow } from "@/types/scope";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

// Record -> rows for the form defaultValues.
const configToRows = (config: Record<string, unknown>): ConfigRow[] =>
  Object.entries(config).map(([key, value]) => ({
    key,
    value: typeof value === "string" ? value : JSON.stringify(value),
  }));

// rows -> Record for the create/update payload.
const rowsToConfig = (rows: ConfigRow[]) =>
  Object.fromEntries(rows.map(({ key, value }) => [key, value]));

type Mode = "read" | "edit" | "add";

export function ScopeConfigCard({
  config,
  onSave,
}: {
  config: Record<string, unknown>;
  onSave: (config: Record<string, unknown>) => Promise<boolean>;
}) {
  const [mode, setMode] = useState<Mode>("read");
  const rows = configToRows(config);

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="text-eyebrow uppercase text-muted-foreground group-data-[size=sm]/card:text-eyebrow">
          Configuration
        </CardTitle>
      </CardHeader>

      {mode === "read" ? (
        <>
          <CardContent className="max-h-64 divide-y overflow-y-auto">
            {rows.length === 0 ? (
              <Empty className="p-6">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <FileText />
                  </EmptyMedia>
                  <EmptyTitle>No configuration yet</EmptyTitle>
                  <EmptyDescription>
                    Start adding configurations to this folder using the button
                    below.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              rows.map(({ key, value }) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-4 py-2 text-sm first:pt-0 last:pb-0"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <FileText className="size-4 shrink-0 text-muted-foreground" />
                    {key}
                  </span>
                  <span className="break-all text-right text-muted-foreground">
                    {value}
                  </span>
                </div>
              ))
            )}
          </CardContent>
          <CardFooter className="justify-end">
            {rows.length === 0 ? (
              <Button variant="outline" onClick={() => setMode("add")}>
                <Plus />
                Add configuration
              </Button>
            ) : (
              <Button variant="outline" onClick={() => setMode("edit")}>
                <Pencil />
                Edit configuration
              </Button>
            )}
          </CardFooter>
        </>
      ) : (
        <ConfigEditForm
          config={config}
          withEmptyRow={mode === "add"}
          onSave={onSave}
          onDone={() => setMode("read")}
        />
      )}
    </Card>
  );
}

// Mounted only while editing so the form always starts from the current config.
function ConfigEditForm({
  config,
  withEmptyRow,
  onSave,
  onDone,
}: {
  config: Record<string, unknown>;
  withEmptyRow: boolean;
  onSave: (config: Record<string, unknown>) => Promise<boolean>;
  onDone: () => void;
}) {
  const [isSaving, startSaving] = useTransition();
  const form = useAppForm({
    defaultValues: {
      config: [
        ...configToRows(config),
        ...(withEmptyRow ? [{ key: "", value: "" }] : []),
      ],
    },
    validators: {
      onSubmit: scopeConfigSchema,
    },
    onSubmit: ({ value }) =>
      startSaving(async () => {
        const ok = await onSave(rowsToConfig(value.config));

        if (ok) {
          startSaving(onDone);
        }
      }),
  });

  // Start scrolled to the bottom so "Add property" is visible and the list doesn't look capped.
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    formRef.current?.scrollTo({ top: formRef.current.scrollHeight });
  }, []);

  return (
    <>
      <CardContent>
        <form
          ref={formRef}
          id="scope-config-form"
          className="-m-1 max-h-64 overflow-y-auto p-1"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <form.AppField name="config" mode="array">
            {() => <ConfigField />}
          </form.AppField>
        </form>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" onClick={onDone} disabled={isSaving}>
          Cancel
        </Button>
        <form.AppForm>
          <form.SubmitButton
            label="Save configuration"
            formId="scope-config-form"
            pending={isSaving}
          />
        </form.AppForm>
      </CardFooter>
    </>
  );
}

// Key/value rows editor bound to the "config" array field.
function ConfigField() {
  const field = useFieldContext<ConfigRow[]>();

  return (
    <Field>
      {field.state.value.map((row, i) => (
        <div key={i} className="flex items-start gap-2">
          <Input
            placeholder="Key"
            autoComplete="off"
            value={row.key}
            onBlur={field.handleBlur}
            onChange={(e) =>
              field.replaceValue(i, { ...row, key: e.target.value })
            }
            aria-invalid={field.state.meta.isTouched && row.key.trim() === ""}
          />
          <Input
            placeholder="Value"
            autoComplete="off"
            value={row.value}
            onChange={(e) =>
              field.replaceValue(i, { ...row, value: e.target.value })
            }
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="hover:bg-destructive/10 hover:text-destructive dark:hover:bg-destructive/20"
            aria-label="Remove property entry"
            onClick={() => field.removeValue(i)}
          >
            <X />
          </Button>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        onClick={(e) => {
          field.pushValue({ key: "", value: "" });
          // Keep the new row and this button in view when the list scrolls.
          const button = e.currentTarget;
          requestAnimationFrame(() =>
            button.scrollIntoView({ block: "nearest" }),
          );
        }}
      >
        <Plus />
        Add configuration
      </Button>
    </Field>
  );
}

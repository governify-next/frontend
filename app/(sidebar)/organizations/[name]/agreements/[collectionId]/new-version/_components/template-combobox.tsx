"use client";

import { useId, useState } from "react";
import { Check, ChevronsUpDown, FileText } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { IAgreementTemplate } from "@/types/agreement";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function TemplateCombobox({
  label,
  value,
  templates,
  orgId,
  currentTemplateId,
  disabled,
  onSelect,
}: {
  label: string;
  value: string | null;
  templates: IAgreementTemplate[];
  orgId: string | null;
  currentTemplateId: string | null;
  disabled: boolean;
  onSelect: (template: IAgreementTemplate) => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const selected = templates.find((template) => template._id === value);

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={id}
            variant="outline"
            role="combobox"
            disabled={disabled}
            className="w-full justify-between font-normal"
          >
            <span className="flex min-w-0 items-center gap-2">
              <FileText className="text-muted-foreground" />
              <span
                className={cn("truncate", !selected && "text-muted-foreground")}
              >
                {selected
                  ? selected.displayName || selected.name
                  : "Select a template..."}
              </span>
            </span>
            <ChevronsUpDown className="opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="end"
          className="w-(--radix-popover-trigger-width) p-0"
        >
          <Command>
            <CommandInput placeholder="Search a template..." />
            <CommandList>
              <CommandEmpty>No templates found.</CommandEmpty>
              <CommandGroup>
                {templates.map((template) => (
                  <CommandItem
                    key={template._id}
                    className="py-2"
                    value={`${template.displayName} ${template.name}`}
                    onSelect={() => {
                      onSelect(template);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        "mt-0.5 self-start",
                        value === template._id ? "opacity-100" : "opacity-0",
                      )}
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="flex items-center gap-2">
                        <span className="truncate">
                          {template.displayName || template.name}
                        </span>
                        {template._id === currentTemplateId && (
                          <Badge>Current</Badge>
                        )}
                        {orgId && template.orgId !== orgId && (
                          <Badge variant="secondary">Public</Badge>
                        )}
                      </span>
                      {template.description && (
                        <span className="line-clamp-2 text-xs text-muted-foreground">
                          {template.description}
                        </span>
                      )}
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </Field>
  );
}

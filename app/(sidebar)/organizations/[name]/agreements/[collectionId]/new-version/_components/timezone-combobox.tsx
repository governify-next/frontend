"use client";

import { useState } from "react";
import { Check, ChevronsUpDown, Globe } from "lucide-react";
import { useFieldContext } from "@/components/form/context";
import { cn } from "@/lib/utils/cn";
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

export function TimezoneCombobox({ label }: { label: string }) {
  const field = useFieldContext<string>();
  const [open, setOpen] = useState(false);

  return (
    <Field>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={field.name}
            variant="outline"
            role="combobox"
            className="w-full justify-between font-normal sm:w-56"
          >
            <span className="flex min-w-0 items-center gap-2">
              <Globe className="text-muted-foreground" />
              <span className="truncate">{field.state.value}</span>
            </span>
            <ChevronsUpDown className="opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-64 p-0">
          <Command>
            <CommandInput placeholder="Search a timezone..." />
            <CommandList>
              <CommandEmpty>No timezones found.</CommandEmpty>
              <CommandGroup>
                {Intl.supportedValuesOf("timeZone").map((timezone) => (
                  <CommandItem
                    key={timezone}
                    value={timezone}
                    keywords={[timezone.replaceAll("_", " ")]}
                    onSelect={() => {
                      field.handleChange(timezone);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        field.state.value === timezone
                          ? "opacity-100"
                          : "opacity-0",
                      )}
                    />
                    <span className="truncate">{timezone}</span>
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

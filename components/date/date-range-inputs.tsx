"use client";

import { isValid, parse } from "date-fns";
import { tz } from "@date-fns/tz";

import { DateTimeInput } from "@/components/date/date-time-input";
import { FieldGroup } from "@/components/ui/field";
import { cn } from "@/lib/utils/cn";
import { EXPAND_DATE_TIME_FORMAT } from "@/lib/utils/formatter";

type DateRangeValue = { from: string; to: string };

const INVALID_DATE_ERROR = `Invalid date, use ${EXPAND_DATE_TIME_FORMAT}`;
const DEFAULT_LABELS = { from: "From", to: "To" };

export const validateDateRange = (
  inputs: DateRangeValue,
  {
    disableFuture = false,
    labels = DEFAULT_LABELS,
    timezone,
  }: {
    disableFuture?: boolean;
    labels?: { from: string; to: string };
    timezone?: string;
  } = {},
) => {
  const options = timezone ? { in: tz(timezone) } : undefined;
  const from = parse(inputs.from, EXPAND_DATE_TIME_FORMAT, new Date(), options);
  const to = parse(inputs.to, EXPAND_DATE_TIME_FORMAT, new Date(), options);
  const errors = {
    from: !inputs.from
      ? null
      : !isValid(from)
        ? INVALID_DATE_ERROR
        : isValid(to) && from.getTime() >= to.getTime()
          ? `"${labels.from}" must be earlier than "${labels.to}"`
          : null,
    to: !inputs.to
      ? null
      : !isValid(to)
        ? INVALID_DATE_ERROR
        : disableFuture && to.getTime() > new Date().getTime()
          ? `"${labels.to}" can't be in the future`
          : null,
  };
  return {
    range:
      isValid(from) && isValid(to) && !errors.from && !errors.to
        ? { from, to }
        : null,
    errors,
  };
};

export function DateRangeInputs({
  id,
  value,
  errors,
  onChange,
  disableFuture = false,
  labels = DEFAULT_LABELS,
  className,
}: {
  id: string;
  value: DateRangeValue;
  errors: { from: string | null; to: string | null };
  onChange: (value: DateRangeValue) => void;
  disableFuture?: boolean;
  labels?: { from: string; to: string };
  className?: string;
}) {
  return (
    <FieldGroup className={cn("gap-4", className)}>
      {(["from", "to"] as const).map((key) => (
        <DateTimeInput
          key={key}
          id={`${id}-${key}`}
          label={labels[key]}
          value={value[key]}
          error={errors[key]}
          onChange={(newValue) => onChange({ ...value, [key]: newValue })}
          disableFuture={disableFuture}
        />
      ))}
    </FieldGroup>
  );
}

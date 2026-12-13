import { FieldLabel } from "@/components/ui/field";

export function FormFieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <FieldLabel htmlFor={htmlFor}>
      <span>
        {children}
        {required && (
          <span aria-hidden className="ml-0.5 text-destructive">
            *
          </span>
        )}
      </span>
    </FieldLabel>
  );
}

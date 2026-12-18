import { FieldGroup } from "@/components/ui/field";
import { cn } from "@/lib/utils/cn";

export function FormFields({
  className,
  ...props
}: React.ComponentProps<typeof FieldGroup>) {
  return <FieldGroup className={cn("gap-5", className)} {...props} />;
}

export function FormRow({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="form-row"
      className={cn(
        "grid gap-5 sm:grid-cols-2 sm:gap-4 [[data-slot=form-card]_&]:grid-cols-1 [[data-slot=form-card]_&]:gap-5 [[data-slot=form-card]_&]:@2xl/main:grid-cols-2",
        className,
      )}
      {...props}
    />
  );
}

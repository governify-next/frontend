import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

export function FormCard({
  variant = "default",
  className,
  ...props
}: React.ComponentProps<typeof Card> & {
  variant?: "default" | "destructive";
}) {
  return (
    <Card
      data-slot="form-card"
      data-variant={variant}
      className={className}
      {...props}
    />
  );
}

export function FormCardGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="form-card-group"
      className={cn("flex flex-col gap-6", className)}
      {...props}
    />
  );
}

export function FormCardHeader({
  className,
  ...props
}: React.ComponentProps<typeof CardHeader>) {
  return (
    <CardHeader
      data-slot="form-card-header"
      className={cn("flex flex-wrap items-center gap-4", className)}
      {...props}
    />
  );
}

export function FormCardHeading({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="form-card-heading"
      className={cn("flex min-w-48 flex-1 flex-col gap-1", className)}
      {...props}
    />
  );
}

export function FormCardTitle({
  className,
  ...props
}: React.ComponentProps<typeof CardTitle>) {
  return (
    <CardTitle
      data-slot="form-card-title"
      className={cn(
        "[[data-slot=form-card][data-variant=destructive]_&]:text-destructive",
        className,
      )}
      {...props}
    />
  );
}

export function FormCardDescription({
  className,
  ...props
}: React.ComponentProps<typeof CardDescription>) {
  return (
    <CardDescription
      data-slot="form-card-description"
      className={className}
      {...props}
    />
  );
}

export function FormCardAction({
  className,
  ...props
}: React.ComponentProps<typeof CardAction>) {
  return (
    <CardAction
      data-slot="form-card-action"
      className={cn("ml-auto flex gap-2 self-center", className)}
      {...props}
    />
  );
}

export function FormCardContent({
  className,
  ...props
}: React.ComponentProps<typeof CardContent>) {
  return (
    <CardContent
      data-slot="form-card-content"
      className={className}
      {...props}
    />
  );
}

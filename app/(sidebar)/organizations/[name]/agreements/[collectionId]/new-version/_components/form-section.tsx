import { Minus } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export function FormSection({
  step,
  title,
  description,
  disabled,
  className,
  children,
}: {
  step: number;
  title: string;
  description: string;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-start gap-2.5">
        <span
          className={cn(
            "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium",
            disabled && "text-muted-foreground",
          )}
        >
          {step}
        </span>
        <div className="flex min-w-0 flex-col gap-0.5 leading-6 @2xl/main:flex-row @2xl/main:items-center @2xl/main:gap-1">
          <h2
            className={cn(
              "shrink-0 text-section-title",
              disabled && "text-muted-foreground",
            )}
          >
            {title}
          </h2>
          <Minus
            className="hidden size-4 shrink-0 text-muted-foreground @2xl/main:inline"
            strokeWidth={2}
          />
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

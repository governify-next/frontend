import { cn } from "@/lib/utils/cn";
import { PageTitle } from "@/components/typography/page-title";
import { PageDescription } from "@/components/typography/page-description";

export function PageContent({
  title,
  description,
  actions,
  className,
  children,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn("mx-auto flex w-full max-w-7xl flex-col gap-6", className)}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <PageTitle>{title}</PageTitle>
          {description && (
            <PageDescription>{description}</PageDescription>
          )}
        </div>
        {actions && (
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4">{children}</div>
    </div>
  );
}

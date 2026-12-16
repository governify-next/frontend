import { Card } from "@/components/ui/card";

export function ConfigSection({
  title,
  description,
  hidden,
  action,
  children,
}: {
  title: string;
  description?: string;
  hidden: boolean;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section hidden={hidden} className="flex flex-col">
      <div className="sticky top-0 z-10 -mx-4 flex items-center justify-between gap-4 bg-background px-4 pt-4 pb-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="text-section-title">{title}</h3>
          {description && (
            <p className="text-description text-muted-foreground">{description}</p>
          )}
        </div>
        {action}
      </div>
      <div className="flex flex-col gap-4 pt-1">{children}</div>
    </section>
  );
}

export function ConfigCard({
  header,
  action,
  children,
}: {
  header: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card size="sm" className="gap-0 py-0 shadow-none">
      <div className="flex items-start justify-between gap-3 border-b bg-muted/40 px-3 py-2">
        <div className="min-w-0 flex-1">{header}</div>
        <div className="flex h-8 shrink-0 items-center gap-2">{action}</div>
      </div>
      <div className="p-3">{children}</div>
    </Card>
  );
}

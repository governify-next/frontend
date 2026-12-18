import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { cn } from "@/lib/utils/cn";

export function EmptyState({
  className,
  ...props
}: React.ComponentProps<typeof Empty>) {
  return (
    <Empty
      data-slot="empty-state"
      className={cn("gap-2", className)}
      {...props}
    />
  );
}

export function EmptyStateMedia({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <EmptyMedia
      data-slot="empty-state-media"
      variant="icon"
      aria-hidden
      className={className}
      {...props}
    />
  );
}

export function EmptyStateTitle({
  className,
  ...props
}: React.ComponentProps<typeof EmptyTitle>) {
  return (
    <EmptyTitle
      data-slot="empty-state-title"
      className={className}
      {...props}
    />
  );
}

export function EmptyStateDescription({
  className,
  ...props
}: React.ComponentProps<typeof EmptyDescription>) {
  return (
    <EmptyDescription
      data-slot="empty-state-description"
      className={cn("max-w-md", className)}
      {...props}
    />
  );
}

export function EmptyStateActions({
  className,
  ...props
}: React.ComponentProps<typeof EmptyContent>) {
  return (
    <EmptyContent
      data-slot="empty-state-actions"
      className={cn("mt-2", className)}
      {...props}
    />
  );
}

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils/cn";

export function OrganizationAvatar({
  label,
  size = "default",
  className,
}: {
  label: string;
  size?: "default" | "xl";
  className?: string;
}) {
  const initials = label
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <Avatar
      className={cn(
        "rounded-lg after:rounded-lg",
        size === "xl" && "size-12",
        className,
      )}
    >
      <AvatarFallback
        className={cn("rounded-lg", size === "xl" && "text-base font-medium")}
      >
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}

import { IRole } from "@/types/organization";
import { Badge } from "@/components/ui/badge";
import { BadgeDot } from "@/components/badge/badge-dot";
import { cn } from "@/lib/utils/cn";

export function RoleBadge({
  role,
  className,
}: {
  role: IRole;
  className?: string;
}) {
  return (
    <Badge
      variant="tinted"
      className={cn("min-w-0 capitalize", className)}
      style={{ color: role.color }}
    >
      <BadgeDot />
      <span className="truncate">{role.name}</span>
    </Badge>
  );
}

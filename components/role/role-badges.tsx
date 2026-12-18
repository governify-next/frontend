import { IRole } from "@/types/organization";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { RoleBadge } from "@/components/role/role-badge";
import { pluralize } from "@/lib/utils/formatter";
import { cn } from "@/lib/utils/cn";

const rolesVisibility = [
  { role: "", overflow: "@2xl/main:hidden" },
  {
    role: "hidden @2xl/main:inline-flex",
    overflow: "hidden @2xl/main:inline-flex @3xl/main:hidden",
  },
  {
    role: "hidden @3xl/main:inline-flex",
    overflow: "hidden @3xl/main:inline-flex",
  },
];

export function RoleBadges({
  roles,
  className,
  ...props
}: React.ComponentProps<"div"> & { roles: IRole[] }) {
  return (
    <div
      data-slot="role-badges"
      className={cn("flex items-center gap-2", className)}
      {...props}
    >
      {roles.slice(0, rolesVisibility.length).map((role, index) => (
        <RoleBadge
          key={role._id}
          role={role}
          className={rolesVisibility[index].role}
        />
      ))}
      {rolesVisibility.map(
        ({ overflow }, index) =>
          roles.length > index + 1 && (
            <RoleBadgesOverflow
              key={index}
              roles={roles.slice(index + 1)}
              className={overflow}
            />
          ),
      )}
    </div>
  );
}

function RoleBadgesOverflow({
  roles,
  className,
}: {
  roles: IRole[];
  className: string;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Badge
          data-slot="role-badges-overflow"
          variant="muted"
          tabIndex={0}
          className={className}
        >
          <span aria-hidden>+{roles.length}</span>
          <span className="sr-only">
            {pluralize(roles.length, "more role")}
          </span>
        </Badge>
      </TooltipTrigger>
      <TooltipContent>
        {roles.map((role) => role.name).join(", ")}
      </TooltipContent>
    </Tooltip>
  );
}

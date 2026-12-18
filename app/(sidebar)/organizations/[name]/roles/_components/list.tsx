"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Pencil, Trash2, Users } from "lucide-react";
import { ItemTitle } from "@/components/ui/item";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { ItemAccent } from "@/components/item/item-accent";
import { ItemCount } from "@/components/item/item-count";
import {
  ItemList,
  ItemListActions,
  ItemListActionsSeparator,
  ItemListContent,
  ItemListDescription,
  ItemListMeta,
} from "@/components/item/item-list";
import { IRole, IRolePayload } from "@/types/organization";
import {
  deleteOrganizationRole,
  updateOrganizationRole,
} from "@/data/organizations/actions";
import { EditRoleDialog } from "./edit-form";

export function RolesList({
  orgName,
  roles,
}: {
  orgName: string;
  roles: (IRole & { members: number })[];
}) {
  const router = useRouter();
  const [roleToDelete, setRoleToDelete] = useState<string | null>(null);
  const [roleToEdit, setRoleToEdit] = useState<IRolePayload | null>(null);

  const handleRoleDelete = async () => {
    const result = await deleteOrganizationRole(orgName, roleToDelete!);

    if (!result.ok) {
      toast.error(result.error);
      return;
    }

    setRoleToDelete(null);
    router.refresh();
    toast.success("Role deleted.");
  };

  const handleRoleEdit = async (payload: IRolePayload) => {
    const result = await updateOrganizationRole(
      orgName,
      roleToEdit!.name,
      payload,
    );

    if (!result.ok) {
      toast.error(result.error);
      return false;
    }

    router.refresh();
    toast.success("Role updated.");
    return true;
  };

  return (
    <>
      <ItemList
        data={roles}
        itemLabel="roles"
        renderItem={(role) => {
          const isAdmin = role.name === "admin";

          return (
            <ItemAccent color={role.color}>
              <ItemListContent>
                <ItemTitle>
                  {role.name}
                  {isAdmin && <Badge variant="outline">Default</Badge>}
                </ItemTitle>
                {role.description && (
                  <ItemListDescription>
                    {role.description}
                  </ItemListDescription>
                )}
              </ItemListContent>
              <ItemListActions>
                <ItemListMeta hideBelow="sm">
                  <ItemCount
                    icon={Users}
                    tone="sky"
                    count={role.members}
                    label="member"
                  />
                </ItemListMeta>
                <ItemListActionsSeparator />
                <Button
                  variant="warning"
                  size="icon-sm"
                  title="Edit role"
                  aria-label={`Edit role ${role.name}`}
                  disabled={isAdmin}
                  onClick={() => setRoleToEdit(role)}
                >
                  <Pencil />
                </Button>
                <Button
                  variant="destructive"
                  size="icon-sm"
                  title="Delete role"
                  aria-label={`Delete role ${role.name}`}
                  disabled={isAdmin}
                  onClick={() => setRoleToDelete(role.name)}
                >
                  <Trash2 />
                </Button>
              </ItemListActions>
            </ItemAccent>
          );
        }}
      />
      <ConfirmDialog
        open={roleToDelete !== null}
        onOpenChange={() => setRoleToDelete(null)}
        title="Delete role?"
        description="This will remove this role from the organization."
        onConfirm={handleRoleDelete}
      />
      {roleToEdit && (
        <EditRoleDialog
          role={roleToEdit}
          open={true}
          onOpenChange={() => setRoleToEdit(null)}
          onRoleChange={handleRoleEdit}
        />
      )}
    </>
  );
}

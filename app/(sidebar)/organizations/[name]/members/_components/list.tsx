"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { Item, ItemTitle } from "@/components/ui/item";
import { UserAvatar } from "@/components/avatar/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/confirm-dialog";
import {
  ItemList,
  ItemListActions,
  ItemListActionsSeparator,
  ItemListContent,
  ItemListDescription,
  ItemListMedia,
  ItemListMeta,
} from "@/components/item/item-list";
import { IMembership, IOrganization } from "@/types/organization";
import {
  removeOrganizationMember,
  updateOrganizationMemberRoles,
} from "@/data/organizations/actions";
import { RoleBadges } from "@/components/role/role-badges";
import { MemberRolesPicker } from "./member-roles-picker";

export function MembersList({
  members,
  organization,
}: {
  members: IMembership[];
  organization: IOrganization;
}) {
  const router = useRouter();
  const [memberToRemove, setMemberToRemove] = useState<string | null>(null);

  const handleMemberRemove = async () => {
    const result = await removeOrganizationMember(
      organization.name,
      memberToRemove!,
    );

    if (!result.ok) {
      toast.error(result.error);
      return;
    }

    setMemberToRemove(null);
    router.refresh();
    toast.success("Member removed.");
  };

  const handleMemberRolesChange = async (
    username: string,
    rolesNames: string[],
  ) => {
    const result = await updateOrganizationMemberRoles(
      organization.name,
      username,
      rolesNames,
    );

    if (!result.ok) {
      toast.error(result.error);
      return false;
    }

    router.refresh();
    toast.success("Roles updated.");
    return true;
  };

  return (
    <>
      <ItemList
        data={members}
        itemLabel="members"
        renderItem={(member) => {
          const username = member.userId.username;
          const isCreator = organization.createdBy === member.userId._id;

          return (
            <Item variant="outline">
              <ItemListMedia>
                <UserAvatar name={username} />
              </ItemListMedia>
              <ItemListContent>
                <ItemTitle>
                  {member.userId.name} {member.userId.surname}
                  {isCreator && <Badge variant="outline">Creator</Badge>}
                </ItemTitle>
                <ItemListDescription>
                  @{username} · {member.userId.email}
                </ItemListDescription>
              </ItemListContent>
              <ItemListActions>
                <ItemListMeta hideBelow="xl">
                  {member.roles.length > 0 ? (
                    <RoleBadges roles={member.roles} />
                  ) : (
                    "No roles"
                  )}
                </ItemListMeta>
                <ItemListActionsSeparator />
                <MemberRolesPicker
                  member={member}
                  roles={organization.roles}
                  organizationCreatorId={organization.createdBy}
                  onRolesChange={(rolesNames) =>
                    handleMemberRolesChange(username, rolesNames)
                  }
                />
                <Button
                  variant="destructive"
                  size="icon-sm"
                  title="Remove member"
                  aria-label={`Remove member ${username}`}
                  disabled={isCreator}
                  onClick={() => setMemberToRemove(username)}
                >
                  <Trash2 />
                </Button>
              </ItemListActions>
            </Item>
          );
        }}
      />
      <ConfirmDialog
        open={memberToRemove !== null}
        onOpenChange={() => setMemberToRemove(null)}
        title="Remove member?"
        description="This will remove this user from the organization."
        onConfirm={handleMemberRemove}
      />
    </>
  );
}

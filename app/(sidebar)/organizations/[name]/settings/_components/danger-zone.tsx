"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import {
  FormCard,
  FormCardContent,
  FormCardDescription,
  FormCardHeader,
  FormCardHeading,
  FormCardTitle,
} from "@/components/form/form-card";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { deleteOrganization } from "@/data/organizations/actions";

export function DangerZone({ orgName }: { orgName: string }) {
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleDelete = async () => {
    const result = await deleteOrganization(orgName);

    if (!result.ok) {
      toast.error(result.error);
      setConfirmOpen(false);
      return;
    }

    toast.success("Organization deleted.");
    router.push("/organizations");
  };

  return (
    <>
      <FormCard variant="destructive">
        <FormCardHeader>
          <FormCardHeading>
            <FormCardTitle>Danger zone</FormCardTitle>
            <FormCardDescription>
              Irreversible and destructive actions.
            </FormCardDescription>
          </FormCardHeading>
        </FormCardHeader>
        <FormCardContent>
          <ItemGroup>
            <Item variant="outline">
              <ItemContent>
                <ItemTitle>Delete this organization</ItemTitle>
                <ItemDescription>
                  Once deleted, it cannot be recovered.
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button
                  variant="destructive"
                  onClick={() => setConfirmOpen(true)}
                >
                  <Trash2 />
                  Delete
                </Button>
              </ItemActions>
            </Item>
          </ItemGroup>
        </FormCardContent>
      </FormCard>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={() => setConfirmOpen(false)}
        title="Delete organization?"
        description="This will permanently delete the organization and all its data."
        onConfirm={handleDelete}
      />
    </>
  );
}

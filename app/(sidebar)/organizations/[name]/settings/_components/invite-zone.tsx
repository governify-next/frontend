"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Eye, RefreshCcw } from "lucide-react";
import { IOrganization } from "@/types/organization";
import { generateOrganizationInviteToken } from "@/data/organizations/actions";
import { Button } from "@/components/ui/button";
import {
  FormCard,
  FormCardAction,
  FormCardContent,
  FormCardDescription,
  FormCardHeader,
  FormCardHeading,
  FormCardTitle,
} from "@/components/form/form-card";
import { CodeBlock } from "@/components/code/code-block";
import { ConfirmDialog } from "@/components/confirm-dialog";

export function InviteZone({
  organization,
  token,
}: {
  organization: IOrganization;
  token: string | null;
}) {
  const [link, setLink] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleShowLink = async (newToken: boolean = false) => {
    let inviteToken = token;
    if (!inviteToken || newToken) {
      const tokenResult = await generateOrganizationInviteToken(
        organization.name,
      );
      if (!tokenResult.ok) {
        toast.error(tokenResult.error);
        setLink(null);
        return;
      }
      inviteToken = tokenResult.data;
    }
    setLink(`${window.location.origin}/invites/${inviteToken}`);
  };

  return (
    <>
      <FormCard>
        <FormCardHeader>
          <FormCardHeading>
            <FormCardTitle>Invite zone</FormCardTitle>
            <FormCardDescription>
              Create an invitation link so that new users can register and
              automatically join this organization.
            </FormCardDescription>
          </FormCardHeading>
          <FormCardAction>
            {link ? (
              <Button variant="outline" onClick={() => setConfirmOpen(true)}>
                Regenerate link
              </Button>
            ) : (
              <Button variant="outline" onClick={() => handleShowLink()}>
                <Eye />
                Show link
              </Button>
            )}
          </FormCardAction>
        </FormCardHeader>
        {link && (
          <FormCardContent>
            <CodeBlock>{link}</CodeBlock>
          </FormCardContent>
        )}
      </FormCard>
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={() => setConfirmOpen(false)}
        title="Regenerate invitation link?"
        description="This will invalidate the previous invitation link."
        onConfirm={() => handleShowLink(true)}
        icon={<RefreshCcw />}
        confirmText="Confirm"
      />
    </>
  );
}

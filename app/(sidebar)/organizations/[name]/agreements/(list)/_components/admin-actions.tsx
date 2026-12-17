"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { createAgreementCollection } from "@/data/agreements/actions";
import { IAgreementCollectionPayload } from "@/types/agreement";
import { CreateAgreementDialog } from "./add-form";

export function AgreementsAdminActions({ orgName }: { orgName: string }) {
  const router = useRouter();
  const [createOpen, setCreateOpen] = useState(false);

  const handleAgreementCreate = async (
    payload: IAgreementCollectionPayload,
  ) => {
    const result = await createAgreementCollection(orgName, payload);

    if (!result.ok) {
      toast.error(result.error);
      return false;
    }

    router.refresh();
    toast.success("Agreement created.");
    return true;
  };

  return (
    <>
      <Button onClick={() => setCreateOpen(true)}>
        <Plus />
        New agreement
      </Button>
      <CreateAgreementDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreate={handleAgreementCreate}
      />
    </>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/confirm-dialog";

export function BackToAgreementButton({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const router = useRouter();
  const [openLeaveDialog, setOpenLeaveDialog] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpenLeaveDialog(true)}>
        <ChevronLeft />
        {label}
      </Button>
      <ConfirmDialog
        open={openLeaveDialog}
        onOpenChange={() => setOpenLeaveDialog(false)}
        title="Leave now?"
        icon={<LogOut />}
        description="All the data you have filled in will be lost."
        onConfirm={() => router.push(href)}
        confirmText="Leave"
      />
    </>
  );
}

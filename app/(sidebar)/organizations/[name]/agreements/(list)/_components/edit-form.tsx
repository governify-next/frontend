import { Hash, Type } from "lucide-react";
import { useAppForm } from "@/components/form";
import { IAgreementCollectionPayload } from "@/types/agreement";
import { collectionFormSchema } from "@/schemas/collection";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export function EditAgreementDialog({
  agreement,
  open,
  onOpenChange,
  onAgreementChange,
}: {
  agreement: IAgreementCollectionPayload;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAgreementChange: (payload: IAgreementCollectionPayload) => Promise<boolean>;
}) {
  const form = useAppForm({
    defaultValues: {
      name: agreement.name,
      displayName: agreement.displayName,
      description: agreement.description,
    },
    validators: {
      onSubmit: collectionFormSchema,
    },
    onSubmit: async ({ value }) => {
      const success = await onAgreementChange(value);
      if (success) {
        onOpenChange(false);
      }
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit agreement</DialogTitle>
          <DialogDescription>
            Update basic agreement details and what it covers.
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <form
            id="edit-agreement-form"
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <FieldGroup className="gap-5">
              <form.AppField name="name">
                {(field) => (
                  <field.TextField
                    label="Name"
                    icon={<Hash />}
                    placeholder="tpa-US-PSG2-2526"
                    autoFocus
                  />
                )}
              </form.AppField>

              <form.AppField name="displayName">
                {(field) => (
                  <field.TextField
                    label="Display name"
                    icon={<Type />}
                    placeholder="TPA US PSG2 2526"
                  />
                )}
              </form.AppField>

              <form.AppField name="description">
                {(field) => (
                  <field.TextareaField
                    label="Description"
                    placeholder="What does this agreement cover?"
                  />
                )}
              </form.AppField>
            </FieldGroup>
          </form>
        </DialogBody>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <form.AppForm>
            <form.SubmitButton
              label="Save changes"
              formId="edit-agreement-form"
            />
          </form.AppForm>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

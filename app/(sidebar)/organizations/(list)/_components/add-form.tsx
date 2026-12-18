import { Hash, Type } from "lucide-react";
import { useAppForm } from "@/components/form";
import { IOrganizationPayload } from "@/types/organization";
import { organizationFormSchema } from "@/schemas/organization";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FormDialogContent } from "@/components/form/form-dialog";
import { FormFields } from "@/components/form/form-fields";
import { Button } from "@/components/ui/button";

export function CreateOrganizationDialog({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (payload: IOrganizationPayload) => Promise<boolean>;
}) {
  const form = useAppForm({
    defaultValues: {
      name: "",
      displayName: "",
      description: "",
    },
    validators: {
      onSubmit: organizationFormSchema,
    },
    onSubmit: async ({ value }) => {
      const success = await onCreate({
        name: value.name,
        description: value.description,
        displayName: value.displayName || undefined,
      });
      if (success) {
        form.reset();
        onOpenChange(false);
      }
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <FormDialogContent size="lg">
        <DialogHeader>
          <DialogTitle>Create a new organization</DialogTitle>
          <DialogDescription>
            Describe its basic details and what it does.
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <form
            id="create-organization-form"
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <FormFields>
              <form.AppField name="name">
                {(field) => (
                  <field.TextField
                    label="Name"
                    icon={<Hash />}
                    placeholder="universidad-sevilla"
                    autoFocus
                  />
                )}
              </form.AppField>

              <form.AppField name="displayName">
                {(field) => (
                  <field.TextField
                    label="Display name"
                    icon={<Type />}
                    placeholder="Universidad de Sevilla"
                  />
                )}
              </form.AppField>

              <form.AppField name="description">
                {(field) => (
                  <field.TextareaField
                    label="Description"
                    placeholder="What does this organization do?"
                  />
                )}
              </form.AppField>
            </FormFields>
          </form>
        </DialogBody>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" onClick={() => form.reset()}>
              Cancel
            </Button>
          </DialogClose>
          <form.AppForm>
            <form.SubmitButton
              label="Create organization"
              formId="create-organization-form"
            />
          </form.AppForm>
        </DialogFooter>
      </FormDialogContent>
    </Dialog>
  );
}

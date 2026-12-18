"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Hash, Pencil, Type } from "lucide-react";
import { useAppForm } from "@/components/form";
import { IOrganization, IOrganizationPayload } from "@/types/organization";
import { organizationFormSchema } from "@/schemas/organization";
import { updateOrganization } from "@/data/organizations/actions";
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
import { FormFields, FormRow } from "@/components/form/form-fields";
import {
  Property,
  PropertyEmpty,
  PropertyLabel,
  PropertyList,
  PropertyValue,
} from "@/components/property/property-list";
import { OrganizationAvatar } from "@/components/avatar/organization-avatar";

function DetailsHeader({
  organization,
  children,
}: {
  organization: IOrganization;
  children: React.ReactNode;
}) {
  return (
    <FormCardHeader>
      <OrganizationAvatar
        label={organization.displayName || organization.name}
        size="xl"
      />
      <FormCardHeading>
        <FormCardTitle>Organization details</FormCardTitle>
        <FormCardDescription>
          Update the organization&apos;s public information.
        </FormCardDescription>
      </FormCardHeading>
      <FormCardAction>{children}</FormCardAction>
    </FormCardHeader>
  );
}

export function OrganizationDetails({
  organization,
}: {
  organization: IOrganization;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleOrganizationChange = async (payload: IOrganizationPayload) => {
    const result = await updateOrganization(organization.name, payload);

    if (!result.ok) {
      toast.error(result.error);
      return false;
    }

    // Same transition as the refresh so read mode only shows once the new data has arrived.
    startTransition(() => {
      if (result.data.name !== organization.name) {
        router.push(`/organizations/${result.data.name}/settings`);
      } else {
        router.refresh();
      }
      setEditing(false);
    });
    toast.success("Organization updated.");
    return true;
  };

  return (
    <FormCard>
      {editing ? (
        <EditOrganizationForm
          organization={organization}
          pending={isPending}
          onOrganizationChange={handleOrganizationChange}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <>
          <DetailsHeader organization={organization}>
            <Button onClick={() => setEditing(true)}>
              <Pencil />
              Edit details
            </Button>
          </DetailsHeader>
          <FormCardContent>
            <PropertyList>
              <Property>
                <PropertyLabel>Name</PropertyLabel>
                <PropertyValue icon={<Hash />}>
                  {organization.name}
                </PropertyValue>
              </Property>
              <Property>
                <PropertyLabel>Display name</PropertyLabel>
                <PropertyValue icon={<Type />}>
                  {organization.displayName || (
                    <PropertyEmpty>Not set</PropertyEmpty>
                  )}
                </PropertyValue>
              </Property>
              <Property>
                <PropertyLabel>Description</PropertyLabel>
                <PropertyValue multiline>
                  {organization.description}
                </PropertyValue>
              </Property>
            </PropertyList>
          </FormCardContent>
        </>
      )}
    </FormCard>
  );
}

function EditOrganizationForm({
  organization,
  pending,
  onOrganizationChange,
  onCancel,
}: {
  organization: IOrganization;
  pending: boolean;
  onOrganizationChange: (payload: IOrganizationPayload) => Promise<boolean>;
  onCancel: () => void;
}) {
  const form = useAppForm({
    defaultValues: {
      name: organization.name,
      displayName: organization.displayName ?? "",
      description: organization.description,
    },
    validators: {
      onSubmit: organizationFormSchema,
    },
    onSubmit: async ({ value }) => {
      await onOrganizationChange({
        name: value.name,
        displayName: value.displayName || undefined,
        description: value.description,
      });
    },
  });

  return (
    <>
      <DetailsHeader organization={organization}>
        <Button variant="outline" onClick={onCancel} disabled={pending}>
          Cancel
        </Button>
        <form.AppForm>
          <form.SubmitButton
            label="Save changes"
            formId="edit-organization-form"
            pending={pending}
          />
        </form.AppForm>
      </DetailsHeader>
      <FormCardContent>
        <form
          id="edit-organization-form"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FormFields>
            <FormRow>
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
            </FormRow>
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
      </FormCardContent>
    </>
  );
}

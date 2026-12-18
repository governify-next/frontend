"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAppForm } from "@/components/form";
import { FieldGroup } from "@/components/ui/field";
import { loginAction } from "@/data/auth/actions";
import { loginFormSchema } from "@/schemas/auth";

export function LoginForm() {
  const router = useRouter();
  const form = useAppForm({
    defaultValues: {
      login: "",
      password: "",
    },
    validators: {
      onSubmit: loginFormSchema,
    },
    onSubmit: async ({ value }) => {
      const error = await loginAction(value);

      if (error) {
        toast.error(error);
        return;
      }

      router.push("/");
    },
  });

  return (
    <form
      id="login-form"
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
    >
      <FieldGroup>
        <form.AppField name="login">
          {(field) => (
            <field.TextField
              label="Login"
              autoComplete="username"
              autoFocus
              required
            />
          )}
        </form.AppField>

        <form.AppField name="password">
          {(field) => (
            <field.TextField
              label="Password"
              type="password"
              autoComplete="current-password"
              required
            />
          )}
        </form.AppField>

        <form.AppForm>
          <form.SubmitButton label="Login" formId="login-form" />
        </form.AppForm>
      </FieldGroup>
    </form>
  );
}

"use client";

import { createFormHook } from "@tanstack/react-form";
import { fieldContext, formContext } from "./context";
import { TextField } from "./text-field";
import { TextareaField } from "./textarea-field";
import { SelectField } from "./select-field";
import { SubmitButton } from "./submit-button";
import { CheckboxField } from "./checkbox-field";
import { PasswordField } from "./password-field";
import { ToggleGroupField } from "./toggle-group-field";
import { SwitchField } from "./switch-field";
import { ColorField } from "./color-field";

export const { useAppForm, withForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    TextField,
    TextareaField,
    SelectField,
    CheckboxField,
    PasswordField,
    ToggleGroupField,
    SwitchField,
    ColorField,
  },
  formComponents: {
    SubmitButton,
  },
});

"use client";

import { UseFormReturn } from "react-hook-form";
import { CommonForm } from "@/components/common/CommonForm";
// import SocialLoginButtons from "@/components/auth/SocialLoginButtons";

import type { AuthFormControl, AuthFormProps } from "@/types/forms";
import SocialLoginButtons from "./SocialLoginButtons";

export {
  completeSignUpFormSchema,
  ForgotPasswordFormSchema,
  InputPasswordFormSchema,
  PasswordUpdateFormSchema,
  signInFormSchema,
  signUpFormSchema,
} from "@/lib/schemas/authFormsSchema";



// export type {
//   AuthFormControl,
//   AuthFormProps,
//   CompleteSignUpFormData,
//   ForgotPasswordFormData,
//   InputPasswordFormData,
//   PasswordUpdateFormData,
//   SignInFormData,
//   SignUpFormData,
// } from "@/types/forms";

export function AuthForm<T extends Record<string, unknown>>({
  methods,
  formControls,
  onSubmit,
  buttonText,
  isBtnDisabled = false,
  showSocial = true,
}: AuthFormProps<T>) {
  return (
    <>
      <CommonForm
        formControls={formControls}
        onSubmit={onSubmit}
        buttonText={buttonText}
        isBtnDisabled={isBtnDisabled}
        methods={methods as unknown as UseFormReturn<T>}
        className="flex flex-col gap-3"
      />

      {showSocial && <SocialLoginButtons />}
    </>
  );
}

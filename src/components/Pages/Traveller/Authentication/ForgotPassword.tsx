"use client";

import { toast } from "sonner";
import { useAuthForm } from "@/hooks/useAuthForm";
import { AuthForm } from "@/components/Pages/Traveller/Authentication/AuthForm";
import { useForgotPassword } from "@/services/AuthenticateService";
import { SCREENS } from "@/constants/screens";
import { ForgotPasswordFormSchema } from "@/lib/schemas/authFormsSchema";
import type { ForgotPasswordFormData, AuthFormControl } from "@/types/forms";
import AuthFormLayout from "./Layout/AuthFormLayout";
import AuthFormMotion from "./Layout/AuthFormMotion";
import ProtectedRoute from "@/components/Pages/Traveller/Authentication/ProtectedRoute";

const formControls: AuthFormControl<ForgotPasswordFormData>[] = [
  { name: "email", label: "Enter your email address", componentType: "input", placeholder: "john@xyz", type: "email" },
];

function ForgotPasswordForm() {
  const { mutate: forgotPassword, isPending } = useForgotPassword();

  const { methods } = useAuthForm<ForgotPasswordFormData>({
    schema: ForgotPasswordFormSchema,
    defaultValues: { email: "" },
    formControls,
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    forgotPassword(
      { body: { email: data.email }, query: null, params: null },
      {
        onSuccess: () => {
          toast.success("Password reset link sent to your email!");
        },
        onError: (error: unknown) => {
          const message = (error as { message?: string })?.message || "Failed to send reset link";
          toast.error(message);
        },
      }
    );
  };

  return (
    <ProtectedRoute redirectTo={SCREENS.SelectedCountry}>
      <AuthFormLayout heading="Forgot your Password?">
        <AuthFormMotion>
          <AuthForm
            methods={methods}
            formControls={formControls}
            onSubmit={onSubmit}
            buttonText={isPending ? "Sending..." : "Send Reset Link"}
            showSocial={false}
            isBtnDisabled={isPending}
          />
        </AuthFormMotion>
      </AuthFormLayout>
    </ProtectedRoute>
  );
}

export default ForgotPasswordForm;

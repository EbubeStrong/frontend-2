"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useAuthForm } from "@/hooks/useAuthForm";
import { AuthForm } from "@/components/Pages/Traveller/Authentication/AuthForm";
import { useResetPassword } from "@/services/AuthenticateService";
import { SCREENS } from "@/constants/screens";
import { PasswordUpdateFormSchema } from "@/lib/schemas/authFormsSchema";
import type { PasswordUpdateFormData, AuthFormControl } from "@/types/forms";
import AuthFormLayout from "./Layout/AuthFormLayout";
import AuthFormMotion from "./Layout/AuthFormMotion";
import ProtectedRoute from "@/components/Pages/Traveller/Authentication/ProtectedRoute";

const formControls: AuthFormControl<PasswordUpdateFormData>[] = [
  { name: "password", label: "Enter your password", componentType: "input", placeholder: "Password", type: "password" },
  { name: "confirmPassword", label: "Confirm your password", componentType: "input", placeholder: "Confirm Password", type: "password" },
];

function PasswordUpdateForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const token = searchParams.get("token") || "";

  const { mutate: resetPassword, isPending } = useResetPassword();

  const { methods } = useAuthForm<PasswordUpdateFormData>({
    schema: PasswordUpdateFormSchema,
    defaultValues: { password: "", confirmPassword: "" },
    formControls,
  });

  const onSubmit = async (data: PasswordUpdateFormData) => {
    if (!email || !token) {
      toast.error("Invalid reset link. Please request a new one.");
      router.push(SCREENS.ForgotPassword);
      return;
    }

    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    resetPassword(
      {
        body: {
          email,
          token,
          newPassword: data.password,
        },
        query: null,
        params: null,
      },
      {
        onSuccess: () => {
          toast.success("Password updated successfully!");
          router.push(SCREENS.SignIn);
        },
        onError: (error: unknown) => {
          const errorMessage = error instanceof Error ? error.message : "Failed to reset password";
          toast.error(errorMessage);
        },
      }
    );
  };

  return (
    <ProtectedRoute redirectTo={SCREENS.SelectedCountry}>
      <AuthFormLayout heading="Reset your Password">
        <AuthFormMotion>
          <AuthForm
            methods={methods}
            formControls={formControls}
            onSubmit={onSubmit}
            buttonText={isPending ? "Updating..." : "Update Password"}
            showSocial={false}
            isBtnDisabled={isPending}
          />
        </AuthFormMotion>
      </AuthFormLayout>
    </ProtectedRoute>
  );
}

export default PasswordUpdateForm;

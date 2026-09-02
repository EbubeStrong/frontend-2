"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { useAuthForm } from "@/hooks/useAuthForm";
import { AuthForm } from "@/components/Pages/Traveller/Authentication/AuthForm";
import { useLogin } from "@/services/AuthenticateService";
import { SCREENS } from "@/constants/screens";
import { InputPasswordFormSchema } from "@/lib/schemas/authFormsSchema";
import type { InputPasswordFormData, AuthFormControl } from "@/types/forms";
import AuthFormLayout from "./Layout/AuthFormLayout";
import AuthFormMotion from "./Layout/AuthFormMotion";

const formControls: AuthFormControl<InputPasswordFormData>[] = [
  { name: "password", label: "Enter your password", componentType: "input", placeholder: "Password", type: "password" },
];

function InputPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const { mutate: login, isPending } = useLogin();

  const { methods } = useAuthForm<InputPasswordFormData>({
    schema: InputPasswordFormSchema,
    defaultValues: { password: "" },
    formControls,
  });

  const onSubmit = async (data: InputPasswordFormData) => {
    if (!email) {
      toast.error("Email is missing. Please start the login process again.");
      router.push(SCREENS.SignIn);
      return;
    }

    login(
      { body: { email, password: data.password }, query: null, params: null },
      {
        onSuccess: async (response) => {
          toast.success("Login successful!");
          if (response?.User) {
            const firstName = response.User.traveller_profile?.first_name || "";
            const lastName = response.User.traveller_profile?.last_name || "";

            const signInResult = await signIn("credentials", {
              email: response.User.email,
              firstName,
              lastName,
              id: response.User.id,
              redirect: false,
            });

            if (signInResult?.ok) {
              router.push(SCREENS.SelectedCountry);
            } else {
              toast.error("Failed to create session");
            }
          }
        },
        onError: (error: unknown) => {
          const message = (error as { message?: string })?.message || "Invalid credentials";
          toast.error(message);
        },
      }
    );
  };

  return (
    <AuthFormLayout heading="Input your Password">
      <AuthFormMotion>
        <AuthForm
          methods={methods}
          formControls={formControls}
          onSubmit={onSubmit}
          buttonText={isPending ? "Signing in..." : "Sign In"}
          showSocial={false}
          isBtnDisabled={isPending}
        />
      </AuthFormMotion>
    </AuthFormLayout>
  );
}

export default InputPasswordForm;

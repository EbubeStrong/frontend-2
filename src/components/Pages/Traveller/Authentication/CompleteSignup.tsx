"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { useAuthForm } from "@/hooks/useAuthForm";
import { AuthForm } from "@/components/Pages/Traveller/Authentication/AuthForm";
import { SCREENS } from "@/constants/screens";
import { useCompleteSignup } from "@/services/AuthenticateService";
import { completeSignUpFormSchema } from "@/lib/schemas/authFormsSchema";
import type { CompleteSignUpFormData, AuthFormControl } from "@/types/forms";
import AuthFormLayout from "./Layout/AuthFormLayout";

const formControls: AuthFormControl<CompleteSignUpFormData>[] = [
  { name: "firstName", label: "First Name", componentType: "input", placeholder: "Enter your first name" },
  { name: "lastName", label: "Last Name", componentType: "input", placeholder: "Enter your last name" },
  {
    name: "gender", label: "Gender", componentType: "select", options: [
      { label: "Male", id: "male" },
      { label: "Female", id: "female" },
      { label: "Other", id: "other" },
    ], placeholder: "Select your gender"
  },
  { name: "password", label: "Password", componentType: "input", type: "password", placeholder: "Password" },
  { name: "confirmPassword", label: "Confirm Password", componentType: "input", type: "password", placeholder: "Confirm Password" },
];

function CompleteSignUpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const email = searchParams.get("email") || "";
  const token = searchParams.get("token") || "";

  const { mutate: completeSignup, isPending } = useCompleteSignup();
  const { methods } = useAuthForm<CompleteSignUpFormData>({
    schema: completeSignUpFormSchema,
    defaultValues: {
      firstName: "",
      lastName: "",
      gender: undefined,
      password: "",
      confirmPassword: "",
    },
    formControls,
  });

  const onSubmit = async (data: CompleteSignUpFormData) => {
    if (!email || !token) {
      router.push(SCREENS.SignUp);
      return;
    }

    completeSignup(
      {
        body: {
          email,
          firstName: data.firstName,
          lastName: data.lastName,
          gender: data.gender ?? "",
          password: data.password,
          confirmPassword: data.confirmPassword,
        },
        query: null,
        params: null,
      },
      {
        onSuccess: async (response) => {
          toast.success("Account created successfully!");

          if (response) {
            const signInResult = await signIn("credentials", {
              email: response.email,
              firstName: data.firstName,
              lastName: data.lastName,
              id: response.id,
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
          const message =
            (error as { message?: string })?.message ||
            "Failed to create account. Please try again.";
          toast.error(message);
          router.push(SCREENS.SignUp);
        },
      }
    );
  };

  if (!email || !token) {
    return (
      <p className="text-red-500 text-center text-xl">Invalid signup link</p>
    );
  }

  return (
    <AuthFormLayout
      heading={
        <>
          <Link href={SCREENS.SignIn}>Sign In</Link>
          <span className="m-2">Or</span>
          <Link
            href={SCREENS.SignUp}
            className="hover:text-primary-blue-400 transition duration-300"
          >
            Sign Up
          </Link>
        </>
      }
    >
      <AuthForm
        methods={methods}
        formControls={formControls}
        onSubmit={onSubmit}
        buttonText={isPending ? "Creating account..." : "Complete Signup"}
        isBtnDisabled={isPending}
        showSocial={false}
      />
    </AuthFormLayout>
  );
}

export default CompleteSignUpForm;

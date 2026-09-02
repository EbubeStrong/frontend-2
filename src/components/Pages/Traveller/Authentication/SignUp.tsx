"use client";

import Link from "next/link";
import { toast } from "sonner";
import { useAuthForm } from "@/hooks/useAuthForm";
import { AuthForm } from "@/components/Pages/Traveller/Authentication/AuthForm";
import { SCREENS } from "@/constants/screens";
import { useRequestSignup } from "@/services/AuthenticateService";
import { signUpFormSchema } from "@/lib/schemas/authFormsSchema";
import type { SignUpFormData, AuthFormControl } from "@/types/forms";
import AuthFormLayout from "./Layout/AuthFormLayout";
import AuthFormMotion from "./Layout/AuthFormMotion";

const formControls: AuthFormControl<SignUpFormData>[] = [
  { name: "email", label: "Enter your email address", componentType: "input", placeholder: "john@xyz", type: "email" },
];

function SignUpForm() {
  const { mutate: requestSignup, isPending } = useRequestSignup();

  const { methods } = useAuthForm<SignUpFormData>({
    schema: signUpFormSchema,
    defaultValues: { email: "" },
    formControls,
  });

  const onSubmit = async (data: SignUpFormData) => {
    requestSignup(
      { body: { email: data.email }, query: null, params: null },
      {
        onSuccess: () => {
          toast.success("Verification link sent to your email!");
        },
        onError: (error: unknown) => {
          const message =
            (error as { message?: string })?.message ||
            "Failed to send verification link. Please try again.";
          toast.error(message);
        },
      }
    );
  };

  return (
    <AuthFormLayout
      heading={
        <>
          <Link href="" className="whitespace-nowrap text-primary-yellow-500 font-bold text-[20px] md:text-[36px] font-bricolage">Sign Up</Link>
          <span className="m-2">Or</span>
          <Link
            href={SCREENS.SignIn}
            className="hover:text-primary-blue-400 transition duration-300 whitespace-nowrap text-primary-yellow-500 font-bold text-[20px] md:text-[36px] font-bricolage"
          >
            Sign In
          </Link>
        </>
      }
    >
      <AuthFormMotion>
        <AuthForm
          methods={methods}
          formControls={formControls}
          onSubmit={onSubmit}
          buttonText={isPending ? "Sending..." : "Continue"}
          showSocial={true}
          isBtnDisabled={isPending}
        />
      </AuthFormMotion>
    </AuthFormLayout>
  );
}

export default SignUpForm;

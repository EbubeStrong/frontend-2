"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuthForm } from "@/hooks/useAuthForm";
import { AuthForm } from "@/components/Pages/Traveller/Authentication/AuthForm";
import { SCREENS } from "@/constants/screens";
import { useRequestLogin } from "@/services/AuthenticateService";
import { signInFormSchema } from "@/lib/schemas/authFormsSchema";
import type { SignInFormData } from "@/types/forms";
import type { AuthFormControl } from "@/types/forms";
import AuthFormLayout from "./Layout/AuthFormLayout";

const formControls: AuthFormControl<SignInFormData>[] = [
  { name: "email", label: "Enter your email address", componentType: "input", placeholder: "john@xyz", type: "email" },
];

function SignInForm() {
  const router = useRouter();
  const { mutate: requestLogin, isPending } = useRequestLogin();

  const { methods } = useAuthForm<SignInFormData>({
    schema: signInFormSchema,
    defaultValues: { email: "" },
    formControls,
  });

  const onSubmit = async (data: SignInFormData) => {
    requestLogin(
      { body: { email: data.email }, query: null, params: null },
      {
        onSuccess: () => {
          toast.success("Login link sent to your email!");
          router.push(`${SCREENS.VerifyLogin}?email=${encodeURIComponent(data.email)}`);
        },
        onError: () => {
          toast.error("Failed to send login link. Please try again.");
        },
      }
    );
  };

  return (
    <AuthFormLayout heading={
      <>
        <Link href=""className="whitespace-nowrap text-primary-yellow-500 font-bold text-[20px] md:text-[36px]"
        style={{fontFamily: "Bricolage Grotesque"}}
        >Sign In</Link>
        <span className="m-4 text-[20px] md:text-[36px] text-primary-yellow-500 font-bold"
        style={{fontFamily: "Bricolage Grotesque"}}
        >Or</span>
        <Link
            href={SCREENS.SignUp}
            className="hover:text-primary-blue-400 text-[20px] md:text-[40px] transition duration-300 text-primary-yellow-500  whitespace-nowrap font-bold"
            style={{fontFamily: "Bricolage Grotesque"}}
        >
            Sign Up
        </Link>
      </>
    }>
            <AuthForm
                methods={methods}
                formControls={formControls}
                onSubmit={onSubmit}
                buttonText={isPending ? "Sending..." : "Continue"}
                showSocial={true}
                isBtnDisabled={isPending}
            />
    </AuthFormLayout>
  );
}

export default SignInForm;

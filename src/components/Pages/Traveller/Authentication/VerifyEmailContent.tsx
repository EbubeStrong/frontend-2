"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useVerifySignup, useVerifyLogin } from "@/services/AuthenticateService";
import { SCREENS } from "@/constants/screens";
import { toast } from "sonner";
import type { VerifyEmailContentProps } from "@/types/auth";

export default function VerifyEmailContent({ type }: VerifyEmailContentProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const token = searchParams.get("token") || "";

  const signupMutation = useVerifySignup();
  const loginMutation = useVerifyLogin();

  const { mutate: verify, isPending } = type === "signup" ? signupMutation : loginMutation;

  useEffect(() => {
    if (!email || !token) return;

    verify(
      { query: { email, token }, body: null, params: null },
      {
        onSuccess: () => {
          if (type === "signup") {
            toast.success("Email verified successfully!");
            router.push(
              `${SCREENS.CompleteSignUp}?email=${encodeURIComponent(email)}&token=${encodeURIComponent(token)}`
            );
          } else {
            toast.success("Email verified, continue with password");
            router.push(`${SCREENS.InputPassword}?email=${encodeURIComponent(email)}`);
          }
        },
        onError: (error: unknown) => {
          if (type === "login") {
            const message = (error as { message?: string })?.message || "Verification failed";
            toast.error(message);
            router.push(SCREENS.SignIn);
          } else {
            router.push(SCREENS.SignUp);
          }
        },
      }
    );
  }, [email, token, verify, router, type]);

  if (!token && email) {
    const actionText = type === "signup" ? "signing up" : "signing in";
    const spamText = type === "signup"
      ? "Didn&apos;t receive the email? Check your spam folder or try signing up again."
      : "Didn&apos;t receive the email? Check your spam folder or try again.";

    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-8">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold mb-4">Check your email</h1>
          <p className="text-gray-600 mb-4">
            We&apos;ve sent a {type} link to <strong>{email}</strong>.
            Click the link in your email to continue {actionText}.
          </p>
          <p className="text-sm text-gray-500" dangerouslySetInnerHTML={{ __html: spamText }} />
        </div>
      </div>
    );
  }

  const verifyingText = type === "signup" ? "Verifying your email..." : "Verifying your login...";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <div className="text-center">
        {isPending ? (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0E2F3C] mx-auto mb-4" />
            <p className="text-lg">{verifyingText}</p>
          </>
        ) : (
          <p className="text-lg">Processing...</p>
        )}
      </div>
    </div>
  );
}

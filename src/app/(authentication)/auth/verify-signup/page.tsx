"use client";

import VerifyEmailContent from "@/components/Pages/Traveller/Authentication/VerifyEmailContent";
import { Suspense } from "react";
// import VerifyEmailContent from "@/features/Auth/VerifyEmailContent";

export default function VerifySignupPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0E2F3C]" />
      </div>
    }>
      <VerifyEmailContent type="signup" />
    </Suspense>
  );
}

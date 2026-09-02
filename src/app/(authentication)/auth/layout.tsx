"use client";
import AuthLayoutWrapper from "@/components/Pages/Traveller/Authentication/Layout/AuthLayout";
import { Suspense } from "react";
import DelayedFallback from "@/components/Pages/Traveller/Authentication/Layout/DelayedFallback";
import type { AuthLayoutProps } from "@/types/auth";

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <AuthLayoutWrapper>
      <Suspense
        fallback={
          <DelayedFallback delay={500}>
            <div className="flex justify-center items-center h-screen">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-gray-500" />
            </div>
          </DelayedFallback>
        }
      >
        {children}
      </Suspense>
    </AuthLayoutWrapper>
  );
}

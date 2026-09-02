"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import type { ReactNode } from "react";

interface AuthRedirectProps {
  children: ReactNode;
  redirectTo?: string;
}

export default function AuthRedirect({
  children,
  redirectTo = "/selected-country",
}: AuthRedirectProps) {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace(redirectTo);
    }
  }, [status, router, redirectTo]);

  if (status === "authenticated") return null;

  return <>{children}</>;
}

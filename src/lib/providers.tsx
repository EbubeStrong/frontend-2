"use client";

import { SessionProvider } from "next-auth/react";
import type { ProvidersProps } from "@/types/providers";

export default function Providers({ children, session }: ProvidersProps) {
  return <SessionProvider session={session}>{children}</SessionProvider>;
}

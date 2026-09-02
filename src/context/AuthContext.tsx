"use client";

import { createContext, useCallback, useMemo, type ReactNode } from "react";
import { useSession, signIn as nextAuthSignIn, signOut as nextAuthSignOut } from "next-auth/react";
import type { Session } from "next-auth";

interface AuthContextValue {
  session: Session | null;
  status: "loading" | "authenticated" | "unauthenticated";
  isAuthenticated: boolean;
  user: Session["user"] | null;
  signIn: typeof nextAuthSignIn;
  signOut: (options?: { callbackUrl?: string; redirect?: boolean }) => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();

  const signOut = useCallback(
    (options?: { callbackUrl?: string; redirect?: boolean }) =>
      nextAuthSignOut(options as never),
    []
  );

  const value = useMemo(
    () => ({
      session,
      status,
      isAuthenticated: status === "authenticated",
      user: session?.user ?? null,
      signIn: nextAuthSignIn,
      signOut,
    }),
    [session, status, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

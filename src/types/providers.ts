import type { PropsWithChildren, ReactNode } from "react";
import type { Session } from "next-auth";

export type ProvidersProps = Readonly<
  PropsWithChildren<{
    session?: Session | null;
  }>
>;

export interface QueryProviderProps {
  children: ReactNode;
}

"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { cn } from "@/lib/utils";
import type { ExtendedThemeProvidersProps } from "@/types/theme";

function ThemeProvider({
  children,
  containerClassName,
  ...props
}: ExtendedThemeProvidersProps) {
  return (
    <NextThemesProvider disableTransitionOnChange script={false} {...props}>
      <div className={cn("overflow-x-clip", containerClassName)}>
        {children}
      </div>
    </NextThemesProvider>
  );
}

export default ThemeProvider;

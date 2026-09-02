import * as React from "react";

import { cn } from "@/lib/utils";
import type { FieldStatus } from "@/types/ui";

function Input({ className, type, status, style, ...props }: React.ComponentProps<"input"> & { status?: FieldStatus }) {
  const ariaInvalid = (props as any)["aria-invalid"];

  const resolvedBorderColor = (() => {
    if (ariaInvalid === "true" || ariaInvalid === true || status === "error") return "var(--state-error)";
    if (status === "success" || (props as any)["data-success"] === "true" || (props as any)["data-success"] === true) return "var(--state-success)";
    return undefined;
  })();

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:font-manrope placeholder:font-medium placeholder:text-base placeholder:leading-none placeholder:tracking-normal placeholder:text-black-3 selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-primary-blue-500 h-12 w-full min-w-0 border bg-transparent px-3 py-3 text-xl leading-none shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-lg text-black-1",
        "focus-visible:border-primary-yellow-500 focus-visible:ring-primary-yellow-500/20 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )}
      style={{ borderRadius: "4px", borderColor: resolvedBorderColor, fontFamily: "Manrope", ...style }}
      {...props}
    />
  );
}

export { Input };

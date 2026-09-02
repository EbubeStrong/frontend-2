import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "placeholder:font-manrope placeholder:font-normal placeholder:text-base placeholder:leading-none placeholder:tracking-normal placeholder:text-black-3 border-primary-blue-500 flex field-sizing-content min-h-12 w-full border bg-transparent px-3 py-3 text-base leading-none shadow-xs transition-[color,box-shadow] outline-none dark:bg-input/30 focus-visible:border-primary-blue-500 focus-visible:ring-primary-blue-500/20 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      style={{ borderRadius: "4px", ...props.style }}
      {...props}
    />
  )
}

export { Textarea }

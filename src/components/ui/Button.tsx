import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-[var(--grey-4)] text-[var(--primary-blue-500)] hover:bg-[var(--primary-blue-500)] hover:text-white",
        primary: "bg-[var(--primary-blue-500)] text-[var(--white)] hover:bg-[var(--primary-yellow-500)] hover:text-white",
        secondary: "bg-[var(--primary-yellow-500)] text-[var(--primary-blue-500)] hover:bg-[var(--primary-blue-500)] hover:text-white",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-white dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        ghost:
          "hover:bg-accent hover:text-white dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        tiny: "",
        small: "",
        normal: "",
        medium: "",
        large: "",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "normal",
    },
  }
)

function  Button({
  className,
  variant,
  size,
  asChild = false,
  style,
  ...restProps
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const ComponentTag = asChild ? Slot : "button"

  const sizeStylesMap: Record<string, React.CSSProperties> = {
    tiny: { minWidth: "82px", minHeight: "48px", padding: "12px 16px" },
    small: { minWidth: "240px", minHeight: "48px", padding: "12px 16px" },
    normal: { minWidth: "280px", minHeight: "56px", padding: "12px 16px" },
    medium: { minWidth: "320px", minHeight: "64px", padding: "12px 16px" },
    large: { minWidth: "341px", minHeight: "73px", padding: "18px 90px" },
  }

  // support legacy size keys from earlier API
  const normalizeSizeKey = (sizeKey?: string) => {
    if (!sizeKey) return "normal"
    if (sizeKey === "default") return "normal"
    if (sizeKey === "sm") return "small"
    if (sizeKey === "lg") return "large"
    return sizeKey
  }

  const normalizedSize = normalizeSizeKey(size as unknown as string | undefined)
  const resolvedSizeStyle = (normalizedSize && (sizeStylesMap as any)[normalizedSize]) || {}

  // Tailwind fallback classes so size props work regardless of layout
  const sizeClassMap: Record<string, string> = {
    tiny: "min-w-[82px] min-h-[48px] px-4 py-2 rounded-2xl",
    small: "min-w-[240px] min-h-[48px] px-4 py-2 rounded-2xl",
    normal: "min-w-[280px] min-h-[56px] px-4 py-3 rounded-2xl",
    medium: "min-w-[320px] min-h-[64px] px-4 py-3 rounded-2xl",
    large: "min-w-[341px] min-h-[73px] px-5 py-4 rounded-2xl",
    icon: "p-2",
    "icon-sm": "p-2",
    "icon-lg": "p-3",
  }

  // An explicit width/height in style overrides the size's min-width/min-height
  const overrideWidth = style?.width !== undefined
  const overrideHeight = style?.height !== undefined

  let sizeClass = (normalizedSize && sizeClassMap[normalizedSize]) || ""
  if (overrideWidth) sizeClass = sizeClass.replace(/min-w-[^ ]+/g, "")
  if (overrideHeight) sizeClass = sizeClass.replace(/min-h-[^ ]+/g, "")

  const sizeStyle = { ...(resolvedSizeStyle as React.CSSProperties) }
  if (overrideWidth) delete sizeStyle.minWidth
  if (overrideHeight) delete sizeStyle.minHeight

  // // dev-only debug to confirm size prop resolution in browser console
  // if (typeof window !== "undefined" && process.env.NODE_ENV !== "production") {
  //   console.debug("Button size resolved:", normalizedSize, { resolvedSizeStyle, sizeClass })
  // }

  // prevent flex containers from shrinking sized buttons (except icon variants)
  return (
    <ComponentTag
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size: (normalizedSize as unknown) as any }),
        "cursor-pointer rounded-lg",
        normalizedSize !== "icon" && "flex-shrink-0",
        sizeClass,
        className,
      )}
      style={{ borderRadius: "0.5rem", ...sizeStyle, ...style }}
      {...restProps}
    />
  )
}

export { Button, buttonVariants }

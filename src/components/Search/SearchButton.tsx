"use client";

import React from "react";

import { Button } from "@/components/ui/Button";
import { MagnifyingGlass } from "@/assets/svgIcons";
import { cn } from "@/lib/utils";
import type { SearchButtonSize } from "@/types/ui";
import type { SearchButtonProps } from "@/types/ui";

const sizeStyles: Record<SearchButtonSize, React.CSSProperties> = {
  small: { height: "46px", padding: "12px 16px", gap: "10px", borderRadius: "8px" },
  default: { height: "48px", padding: "12px 24px", gap: "12px", borderRadius: "8px" },
  medium: { height: "56px", padding: "12px 24px", gap: "12px", borderRadius: "10px" },
};

export default function SearchButton({
  backgroundColor,
  size = "small",
  label = "Search",
  searchIcon,
  className,
  style,
  variant = "secondary",
  ...props
}: SearchButtonProps) {
  // const mappedSize: ButtonVariantSize = size === "small" ? "small" : size === "medium" ? "medium" : "normal";

  return (
    <Button
      type="button"
      variant={variant}
      className={cn(
        "group inline-flex items-center justify-center font-semibold text-white  transition-opacity rounded-lg",
        className
      )}
      style={{ ...(backgroundColor ? { backgroundColor } : {}), ...sizeStyles[size ?? "small"], ...style }}
      {...props}
    >
      <span>{label}</span>
      {searchIcon ?? <MagnifyingGlass fill={true} className="h-5 w-5 shrink-0 brightness-0 invert group-hover:brightness-100 group-hover:invert-0" />}
    </Button>
  );
}

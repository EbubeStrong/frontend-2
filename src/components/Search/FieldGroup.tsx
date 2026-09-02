"use client";

import React from "react";
import { Label } from "@/components/ui/Label";
import type { FieldGroupProps } from "@/types/ui";

export default function FieldGroup({
  label,
  children,
  className = "",
  labelClassName = "",
}: FieldGroupProps) {
  return (
    <div className={`flex w-full flex-col gap-2 ${className}`.trim()}>
      <Label className={`font-extrabold text-base ${labelClassName}`.trim()}>{label}</Label>
      {children}
    </div>
  );
}

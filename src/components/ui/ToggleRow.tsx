import React from "react";
import { Switch } from "@/components/ui/Switch";
import { cn } from "@/lib/utils";
import type { ToggleRowProps } from "@/types/ui";

export default function ToggleRow({
  label,
  checked,
  onCheckedChange,
  className,
  labelClassName,
}: ToggleRowProps) {
  return (
    <label className={cn("flex items-center justify-between gap-5", className)}>
      <p className={cn("block text-base font-extrabold text-black-100 text-[16px] whitespace-nowrap font-manrope", labelClassName)}>
        {label}
      </p>
      <Switch
        className="h-[22px] w-[42px] border-0 [&_[data-slot=switch-thumb]]:size-5 [&_[data-slot=switch-thumb][data-state=checked]]:translate-x-[20px] data-[state=checked]:bg-emerald-500"
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(Boolean(value))}
      />
    </label>
  );
}

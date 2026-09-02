import React from "react";
import { cn } from "@/lib/utils";
import type { PanelCardProps } from "@/types/ui";

export default function PanelCard({ children, className }: PanelCardProps) {
  return (
    <div
      className={cn(
        "w-full max-w-3xl border border-rnr-gray-200 rounded-xl",
        className
      )}
    >
      {children}
    </div>
  );
}

"use client";

import { cn } from "@/lib/utils";
import { destinationFiltersConfig } from "@/config/filters";

import CommonFiltersPanel from "./CommonFiltersPanel";
import type { DestinationFiltersPanelProps } from "@/types/filter";

export default function DestinationFiltersPanel({ className }: DestinationFiltersPanelProps) {
  return (
    <CommonFiltersPanel
      config={destinationFiltersConfig}
      className={cn("w-full max-w-[391px] p-6", className)}
    />
  );
}   
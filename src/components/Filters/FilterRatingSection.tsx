"use client";

import { cn } from "@/lib/utils";
import type { FilterRatingSectionProps } from "@/types/filter";
import Rating from "@/components/ui/Rating";

export default function FilterRatingSection({
  title,
  value,
  className,
  maxValue = 5,
}: FilterRatingSectionProps) {
  return (
    <section className={cn("space-y-4", className)}>
      <h3 className="text-[16px] font-extrabold tracking-[-0.32px] text-[#0e2f3c]">
        {title}
      </h3>

      <Rating rating={value} max={maxValue} className="text-[#e09f3e]" />
    </section>
  );
}
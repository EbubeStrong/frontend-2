"use client";

import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { cn } from "@/lib/utils";
import type { FilterCheckboxSectionProps } from "@/types/filter";

export default function FilterCheckboxSection({
  title,
  options,
  showSeeMore = false,
  className,
  onSeeMoreClick,
  selectedValues,
  onToggleOption,
}: FilterCheckboxSectionProps) {
  return (
    <section className={cn("space-y-4", className)}>
      <h3 className="text-[18px] font-extrabold tracking-[-0.32px] text-[#0e2f3c]">
        {title}
      </h3>

      <div className="flex flex-col gap-4">
        {options.map((option) => (
          <label key={option.id} className="flex items-center gap-2 text-[16px] text-[#282828]">
            <Checkbox
              checked={selectedValues?.includes(option.id) ?? option.checked}
              disabled={option.disabled}
              onCheckedChange={() => onToggleOption?.(option.id)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>

      {showSeeMore ? (
        <Button
        size="tiny"
          variant="ghost"
          className="h-auto px-0 text-[16px] font-extrabold text-[#e09f3e]"
          onClick={onSeeMoreClick}
        >
          See more
        </Button>
      ) : null}
    </section>
  );
}
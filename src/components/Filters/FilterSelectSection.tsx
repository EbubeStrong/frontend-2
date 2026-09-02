"use client";

import { useMemo } from "react";

import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { cn } from "@/lib/utils";
import type { FilterSelectSectionProps } from "@/types/filter";

export default function FilterSelectSection({
  title,
  placeholder,
  options,
  value,
  multiple = false,
  className,
  onValueChange,
}: FilterSelectSectionProps) {
  const selectedValues = useMemo(() => value ?? [], [value]);
  const selectedLabels = useMemo(
    () => options.filter((option) => selectedValues.includes(option.value)).map((option) => option.label),
    [options, selectedValues],
  );

  const triggerLabel = selectedLabels.length === 0
    ? placeholder
    : selectedLabels.length === 1
      ? selectedLabels[0]
      : `${selectedLabels.length} selected`;

  const toggleOption = (optionValue: string) => {
    if (!multiple) {
      onValueChange?.([optionValue]);
      return;
    }

    const isSelected = selectedValues.includes(optionValue);
    onValueChange?.(
      isSelected
        ? selectedValues.filter((selectedValue) => selectedValue !== optionValue)
        : [...selectedValues, optionValue],
    );
  };

  return (
    <section className={cn("space-y-4", className)}>
      <h3 className="text-[16px] font-extrabold tracking-[-0.32px] text-[#0e2f3c]">
        {title}
      </h3>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="h-14 w-full justify-between text-base font-normal text-[#282828] hover:bg-transparent hover:border-[#0e2f3c] hover:text-primary-blue-500">
            <span className={cn(selectedLabels.length === 0 && "text-[#8e8e8e]")}>{triggerLabel}</span>
            <ChevronDownIcon className="size-5 text-[#0e2f3c]" />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          className="w-(--radix-popover-trigger-width) min-w-(--radix-popover-trigger-width) p-2"
        >
          <div className="flex flex-col gap-1">
            {options.map((option) => {
              const isSelected = selectedValues.includes(option.value);

              return (
                <Button
                  key={option.value}
                  type="button"
                  variant="ghost"
                  size="tiny"
                  aria-pressed={isSelected}
                  className={cn(
                    "w-full justify-start rounded-md px-3 py-2 text-left text-[14px] font-medium text-[#282828] transition-colors h-auto",
                    isSelected && "bg-[#0e2f3c]/10 text-[#0e2f3c]",
                  )}
                  onClick={() => toggleOption(option.value)}
                >
                  <span>{option.label}</span>
                </Button>
              );
            })}
          </div>
        </PopoverContent>
      </Popover>
    </section>
  );
}
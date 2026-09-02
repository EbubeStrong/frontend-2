"use client";

import { useMemo, useRef, useState } from "react";

import { Input } from "@/components/ui/Input";
import { Slider } from "@/components/ui/Slider";
import { cn } from "@/lib/utils";
import type { FilterPriceRangeProps } from "@/types/filter";

const resolveLabelFromValue = (value: number, labels?: Array<{ value: number; label: string }>) => {
  if (!labels?.length) return `₦${value}`;

  const exactLabel = labels.find((item) => item.value === value)?.label;
  if (exactLabel) return exactLabel;

  const closestLabel = [...labels].sort((left, right) => Math.abs(left.value - value) - Math.abs(right.value - value))[0];
  return closestLabel?.label ?? `₦${value}`;
};

export default function FilterPriceRangeSection({
  title,
  minLabel,
  maxLabel,
  sliderValue = [0, 100],
  minValue = 0,
  maxValue = 100,
  presentation = "inputs",
  mode = "range",
  valueLabels,
  className,
  onSliderValueChange,
}: FilterPriceRangeProps) {
  const [isInteracting, setIsInteracting] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const sliderWrapperRef = useRef<HTMLDivElement | null>(null);

  const activeStartValue = useMemo(() => sliderValue[0] ?? minValue, [minValue, sliderValue]);
  const activeEndValue = useMemo(() => sliderValue[1] ?? maxValue, [maxValue, sliderValue]);
  const bubblePosition = useMemo(() => {
    const displayValue = (activeStartValue + activeEndValue) / 2;
    const rangeSpan = maxValue - minValue || 1;
    const percentage = ((displayValue - minValue) / rangeSpan) * 100;
    return Math.min(100, Math.max(0, percentage));
  }, [activeEndValue, activeStartValue, maxValue, minValue]);

  const bubbleValue = `${resolveLabelFromValue(activeStartValue, valueLabels)} - ${resolveLabelFromValue(activeEndValue, valueLabels)}`;

  const sliderControlValue = useMemo(() => {
    if (mode === "single") {
      return [activeStartValue];
    }

    return sliderValue.length > 0 ? sliderValue : [minValue, maxValue];
  }, [activeStartValue, maxValue, minValue, mode, sliderValue]);

  const handleSliderValueChange = (nextValue: number[]) => {
    setIsInteracting(true);
    onSliderValueChange?.(mode === "single" ? [nextValue[0] ?? minValue] : nextValue);
  };

  const handleCommit = (nextValue: number[]) => {
    if (mode === "single") {
      onSliderValueChange?.([nextValue[0] ?? minValue]);
    }
    setIsInteracting(false);
  };

  const bubbleLabel = useMemo(() => bubbleValue, [bubbleValue]);

  return (
    <section className={cn("space-y-4", className)}>
      <h3 className="text-[16px] font-extrabold tracking-[-0.32px] text-[#0e2f3c]">
        {title}
      </h3>

      {presentation === "inputs" ? (
        <div className="flex gap-4">
          <Input readOnly value={minLabel} className="h-14 w-full text-sm" />
          <Input readOnly value={maxLabel} className="h-14 w-full text-sm" />
        </div>
      ) : null}

      <div
        ref={sliderWrapperRef}
        className="relative pt-10"
        onPointerEnter={() => setIsHovering(true)}
        onPointerLeave={() => {
          setIsHovering(false);
        }}
      >
        {presentation === "bubble" && (isInteracting || isHovering || mode === "range") ? (
          <div
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-[12px] border border-[#e0e0e0] bg-white px-4 py-3 text-[16px] font-medium tracking-[-0.32px] text-[#0e2f3c] shadow-[0px_4px_20px_rgba(14,47,60,0.2)]"
            style={{ left: `${bubblePosition}%` }}
          >
            {bubbleLabel}
          </div>
        ) : null}

        <Slider
          min={minValue}
          max={maxValue}
          value={sliderControlValue}
          onValueChange={handleSliderValueChange}
          onValueCommit={handleCommit}
          onPointerDownCapture={() => setIsInteracting(true)}
          onPointerUpCapture={() => setIsInteracting(false)}
          onPointerCancel={() => setIsInteracting(false)}
          onBlur={() => setIsInteracting(false)}
          className={cn(
            "w-full *:data-[slot=slider-track]:bg-primary-yellow-500/30 *:data-[slot=slider-range]:bg-primary-yellow-500 *:data-[slot=slider-thumb]:size-4 *:data-[slot=slider-thumb]:border-primary-yellow-500 *:data-[slot=slider-thumb]:bg-primary-yellow-500",
          )}
        />
      </div>
    </section>
  );
}
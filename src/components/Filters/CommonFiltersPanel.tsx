"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Separator } from "@/components/ui/Separator";
import { cn } from "@/lib/utils";
import type {
  FilterPanelSectionConfig,
  FilterChipOption,
} from "@/types/filter";

import FilterCheckboxSection from "./FilterCheckboxSection";
import FilterChipRow from "./FilterChipRow";
import FilterPriceRangeSection from "./FilterPriceRangeSection";
import FilterRatingSection from "./FilterRatingSection";
import FilterSelectSection from "./FilterSelectSection";
import type { CommonFiltersPanelProps, FilterPanelState } from "@/types/filter";

const isDefaultRange = (value: number[], defaultValue?: number[]) => {
  if (!defaultValue) return false;
  return value.length === defaultValue.length && value.every((item, index) => item === defaultValue[index]);
};

const resolvePriceLabel = (value: number, labels?: Array<{ value: number; label: string }>) => {
  if (!labels?.length) return `₦${value}`;

  const exactMatch = labels.find((item) => item.value === value);
  if (exactMatch) return exactMatch.label;

  const nearestMatch = [...labels].sort(
    (left, right) => Math.abs(left.value - value) - Math.abs(right.value - value),
  )[0];

  return nearestMatch?.label ?? `₦${value}`;
};

const buildInitialState = (sections: FilterPanelSectionConfig[]): FilterPanelState => {
  return sections.reduce<FilterPanelState>(
    (accumulator, section) => {
      switch (section.kind) {
        case "checkbox":
          accumulator.checkboxValues[section.id] = [];
          break;
        case "priceRange":
          accumulator.rangeValues[section.id] =
            section.defaultValue ??
            (section.mode === "single"
              ? [section.minValue ?? 0]
              : [section.minValue ?? 0, section.maxValue ?? 100]);
          break;
        case "select":
          accumulator.selectValues[section.id] = section.defaultValue ?? [];
          break;
        case "rating":
          accumulator.ratingValues[section.id] = section.defaultValue ?? 0;
          break;
        default:
          break;
      }

      return accumulator;
    },
    {
      checkboxValues: {},
      rangeValues: {},
      selectValues: {},
      ratingValues: {},
    },
  );
};

export default function CommonFiltersPanel({ config, className }: CommonFiltersPanelProps) {
  const [filterState, setFilterState] = useState<FilterPanelState>(() => buildInitialState(config.sections));

  const activeChips = useMemo<FilterChipOption[]>(() => {
    const chips: FilterChipOption[] = [];

    config.sections.forEach((section) => {
      switch (section.kind) {
        case "checkbox": {
          const selectedValues = filterState.checkboxValues[section.id] ?? [];
          selectedValues.forEach((selectedValue) => {
            const selectedOption = section.options.find((option) => option.id === selectedValue);
            if (!selectedOption) return;

            chips.push({
              id: `${section.id}-${selectedOption.id}`,
              sectionId: section.id,
              value: selectedOption.id,
              label: selectedOption.label,
              removable: true,
              kind: "checkbox",
            });
          });
          break;
        }
        case "priceRange": {
          const selectedRange = filterState.rangeValues[section.id];
          if (selectedRange && !isDefaultRange(selectedRange, section.defaultValue)) {
            chips.push({
              id: section.id,
              sectionId: section.id,
              value: selectedRange,
              label:
                section.mode === "single"
                  ? resolvePriceLabel(selectedRange[0] ?? 0, section.valueLabels)
                  : `${resolvePriceLabel(selectedRange[0] ?? 0, section.valueLabels)} - ${resolvePriceLabel(selectedRange[1] ?? 0, section.valueLabels)}`,
              removable: true,
              kind: "range",
            });
          }
          break;
        }
        case "select": {
          const selectedValues = filterState.selectValues[section.id] ?? [];
          selectedValues.forEach((selectedValue) => {
            const selectedOption = section.options.find((option) => option.value === selectedValue);
            if (!selectedOption) return;

            chips.push({
              id: `${section.id}-${selectedOption.value}`,
              sectionId: section.id,
              value: selectedOption.value,
              label: selectedOption.label,
              removable: true,
              kind: "select",
            });
          });
          break;
        }
        case "rating": {
          const ratingValue = filterState.ratingValues[section.id] ?? 0;
          if (ratingValue > 0) {
            chips.push({
              id: section.id,
              sectionId: section.id,
              value: ratingValue,
              label: `${ratingValue} stars`,
              removable: true,
              kind: "rating",
            });
          }
          break;
        }
        default:
          break;
      }
    });

    return chips;
  }, [config.sections, filterState]);

  const clearSectionSelection = (section: FilterPanelSectionConfig) => {
    setFilterState((currentState) => {
      switch (section.kind) {
        case "checkbox":
          return {
            ...currentState,
            checkboxValues: {
              ...currentState.checkboxValues, 
              [section.id]: [],
            },
          };
        case "priceRange":
          return {
            ...currentState,
            rangeValues: {
              ...currentState.rangeValues,
              [section.id]: section.defaultValue ?? [section.minValue ?? 0, section.maxValue ?? 100],
            },
          };
        case "select":
          return {
            ...currentState,
            selectValues: {
              ...currentState.selectValues,
              [section.id]: [],
            },
          };
        case "rating":
          return {
            ...currentState,
            ratingValues: {
              ...currentState.ratingValues,
              [section.id]: 0,
            },
          };
        default:
          return currentState;
      }
    });
  };

  const removeChip = (chipToRemove: FilterChipOption) => {
    const section = config.sections.find((sectionItem) => sectionItem.id === chipToRemove.sectionId);
    if (!section) return;

    if (chipToRemove.kind === "checkbox" && typeof chipToRemove.value === "string") {
      setFilterState((currentState) => ({
        ...currentState,
        checkboxValues: {
          ...currentState.checkboxValues,
          [section.id]: (currentState.checkboxValues[section.id] ?? []).filter(
            (selectedValue) => selectedValue !== chipToRemove.value,
          ),
        },
      }));
      return;
    }

    if (chipToRemove.kind === "select" && typeof chipToRemove.value === "string") {
      setFilterState((currentState) => ({
        ...currentState,
        selectValues: {
          ...currentState.selectValues,
          [section.id]: (currentState.selectValues[section.id] ?? []).filter(
            (selectedValue) => selectedValue !== chipToRemove.value,
          ),
        },
      }));
      return;
    }

    clearSectionSelection(section);
  };

  const renderSection = (section: FilterPanelSectionConfig) => {
    switch (section.kind) {
      case "checkbox":
        return (
          <FilterCheckboxSection
            title={section.title}
            options={section.options}
            showSeeMore={section.showSeeMore}
            className={section.className}
            selectedValues={filterState.checkboxValues[section.id]}
            onToggleOption={(optionId) => {
              setFilterState((currentState) => {
                const currentValues = currentState.checkboxValues[section.id] ?? [];
                const isSelected = currentValues.includes(optionId);
                return {
                  ...currentState,
                  checkboxValues: {
                    ...currentState.checkboxValues,
                    [section.id]: isSelected
                      ? currentValues.filter((value) => value !== optionId)
                      : [...currentValues, optionId],
                  },
                };
              });
            }}
          />
        );

      case "priceRange":
        return (
          <FilterPriceRangeSection
            title={section.title}
            minLabel={section.minLabel}
            maxLabel={section.maxLabel}
            minValue={section.minValue}
            maxValue={section.maxValue}
            sliderValue={filterState.rangeValues[section.id]}
            presentation={section.presentation}
            mode={section.mode}
            valueLabels={section.valueLabels}
            className={section.className}
            onSliderValueChange={(value) => {
              setFilterState((currentState) => ({
                ...currentState,
                rangeValues: {
                  ...currentState.rangeValues,
                  [section.id]: section.mode === "single" ? [value[0] ?? 0] : value,
                },
              }));
            }}
          />
        );

      case "select":
        return (
          <FilterSelectSection
            title={section.title}
            placeholder={section.placeholder}
            options={section.options}
            value={filterState.selectValues[section.id]}
            multiple={section.multiple}
            className={section.className}
            onValueChange={(value) => {
              setFilterState((currentState) => ({
                ...currentState,
                selectValues: {
                  ...currentState.selectValues,
                  [section.id]: value,
                },
              }));
            }}
          />
        );

      case "rating":
        return (
          <FilterRatingSection
            title={section.title}
            value={filterState.ratingValues[section.id] ?? 0}
            maxValue={section.maxValue}
            className={section.className}
            onValueChange={(value) => {
              setFilterState((currentState) => ({
                ...currentState,
                ratingValues: {
                  ...currentState.ratingValues,
                  [section.id]: value,
                },
              }));
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <aside className={cn("w-full rounded-[20px] border border-[#e0e0e0] bg-white shadow-[0px_4px_20px_0px_rgba(14,47,60,0.2)]", className)}>
      <div className="p-6">
        {config.title ? (
          <>
            <p className="text-[24px] font-bold leading-[1.1] tracking-[-0.96px] text-[#0e2f3c]">{config.title}</p>
            <Separator className="mt-6 bg-[#e0e0e0]" />
          </>
        ) : null}

        {config.showActiveChips && activeChips.length > 0 ? (
          <div className="pt-6">
            <FilterChipRow chips={activeChips} onRemoveChip={(chipId) => {
              const chip = activeChips.find((chipItem) => chipItem.id === chipId);
              if (chip) removeChip(chip);
            }} />
          </div>
        ) : null}

        <div className={cn("space-y-6", config.showActiveChips && activeChips.length > 0 ? "pt-6" : config.title ? "pt-6" : undefined)}>
          {config.sections.map((section) => (
            <div key={section.id} className={section.className}>
              {renderSection(section)}
              {section.dividerAfter ? <Separator className="mt-6 bg-[#e0e0e0]" /> : null}
            </div>
          ))}

          {config.footer?.variant === "action" ? (
            <Button type="button" className="h-16 w-full rounded-xl bg-[#0e2f3c] text-[16px] font-bold text-white">
              {config.footer.actionLabel}
            </Button>
          ) : null}

          {config.footer?.variant === "clear-apply" ? (
            <div className="flex items-center justify-between gap-4 pt-2">
              <Button type="button" variant="link" className="text-[16px] font-extrabold tracking-[-0.32px] text-[#0e2f3c] h-auto min-w-0 px-0 hover:bg-transparent" onClick={() => {
                config.sections.forEach((section) => clearSectionSelection(section));
              }}>
                {config.footer.clearLabel}
              </Button>
              <Button type="button" className="h-12 w-[110px] rounded-xl bg-[#0e2f3c] text-[14px] font-extrabold text-white">
                {config.footer.applyLabel}
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </aside>
  );
}

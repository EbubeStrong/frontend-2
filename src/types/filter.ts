export type FilterCheckboxOption = {
  id: string;
  label: string;
  checked?: boolean;
  disabled?: boolean;
};

export type FilterCheckboxSectionProps = {
  title: string;
  options: FilterCheckboxOption[];
  showSeeMore?: boolean;
  className?: string;
  onSeeMoreClick?: () => void;
  selectedValues?: string[];
  onToggleOption?: (optionId: string) => void;
};

export type FilterPriceRangeProps = {
  title: string;
  minLabel: string;
  maxLabel: string;
  sliderValue?: number[];
  minValue?: number;
  maxValue?: number;
  presentation?: "inputs" | "bubble";
  mode?: "range" | "single";
  valueLabels?: Array<{ value: number; label: string }>;
  className?: string;
  onSliderValueChange?: (value: number[]) => void;
};

export type FilterSelectOption = {
  label: string;
  value: string;
};

export type FilterSelectSectionProps = {
  title: string;
  placeholder: string;
  options: FilterSelectOption[];
  value?: string[];
  multiple?: boolean;
  className?: string;
  onValueChange?: (value: string[]) => void;
};

export type FilterChipOption = {
  id: string;
  label: string;
  removable?: boolean;
  sectionId?: string;
  value?: string | number | number[];
  kind?: "select" | "rating" | "range" | "checkbox";
};

export type FilterChipRowProps = {
  chips: FilterChipOption[];
  className?: string;
  onRemoveChip?: (chipId: string) => void;
};

export type FilterRatingSectionProps = {
  title: string;
  value: number;
  maxValue?: number;
  className?: string;
  onValueChange?: (value: number) => void;
};

export type FilterSectionBaseConfig = {
  id: string;
  className?: string;
  dividerAfter?: boolean;
};

export type FilterCheckboxSectionConfig = FilterSectionBaseConfig & {
  kind: "checkbox";
  title: string;
  options: FilterCheckboxOption[];
  showSeeMore?: boolean;
};

export type FilterPriceRangeSectionConfig = FilterSectionBaseConfig & {
  kind: "priceRange";
  title: string;
  minLabel: string;
  maxLabel: string;
  minValue?: number;
  maxValue?: number;
  defaultValue?: number[];
  badgeLabel?: string;
  presentation?: "inputs" | "bubble";
  mode?: "range" | "single";
  valueLabels?: Array<{ value: number; label: string }>;
};

export type FilterSelectSectionConfig = FilterSectionBaseConfig & {
  kind: "select";
  title: string;
  placeholder: string;
  options: FilterSelectOption[];
  defaultValue?: string[];
  multiple?: boolean;
};

export type FilterRatingSectionConfig = FilterSectionBaseConfig & {
  kind: "rating";
  title: string;
  maxValue?: number;
  defaultValue?: number;
};

export type FilterPanelSectionConfig =
  | FilterCheckboxSectionConfig
  | FilterPriceRangeSectionConfig
  | FilterSelectSectionConfig
  | FilterRatingSectionConfig;

export type FilterPanelFooterConfig =
  | {
      variant: "action";
      actionLabel: string;
    }
  | {
      variant: "clear-apply";
      clearLabel: string;
      applyLabel: string;
    };

export type FilterPanelConfig = {
  title?: string;
  showActiveChips?: boolean;
  sections: FilterPanelSectionConfig[];
  footer?: FilterPanelFooterConfig;
};

// ===== FILTER COMPONENT PROPS =====

export type AccommodationFiltersSidebarProps = {
  className?: string;
};

export type CommonFiltersPanelProps = {
  config: FilterPanelConfig;
  className?: string;
};

export type FilterPanelState = {
  checkboxValues: Record<string, string[]>;
  rangeValues: Record<string, number[]>;
  selectValues: Record<string, string[]>;
  ratingValues: Record<string, number>;
};

export type DestinationFiltersPanelProps = {
  className?: string;
};
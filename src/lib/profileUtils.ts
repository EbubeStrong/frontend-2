import type { Option } from "@/types/profile";

export function findLabel(options: Option[], value: string) {
  return options.find((option) => option.value === value)?.label || "-";
}

export function renderListValue(options: Option[], values: string[]) {
  if (values.length === 0) return "-";
  return values.map((value) => findLabel(options, value)).join(", ");
}

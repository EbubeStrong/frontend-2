"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import DatePicker from "@/components/ui/DatePicker";

import FieldGroup from "./FieldGroup";
import type { SearchFormProps } from "@/types/ui";
import SearchButton from "./SearchButton";

const themeStyles: Record<
  string,
  { field: string; label: string; placeholder: string; button: string }
> = {
  dark: {
    field: "rounded-[7px] p-3 text-sm lg:text-base border-2 bg-transparent text-white placeholder:text-white flex-1 focus-visible:shadow-none focus-visible:ring-0 focus-visible:border-primary-yellow-500",
    label: "text-white",
    placeholder: "",
    button: "hover:bg-primary-yellow-500",
  },
  light: {
    field: "rounded-[7px] p-3 text-sm lg:text-base border-2 bg-transparent text-primary-blue-500 placeholder:text-gray-500 flex-1 focus-visible:shadow-none focus-visible:ring-0 focus-visible:border-primary-yellow-500 hover:bg-transparent hover:text-primary-blue-500",
    label: "",
    placeholder: "",
    button: "h-full py-3 px-4 text-primary-blue-500",
  },
};

export default function SearchForm({
  showDestination = false,
  theme = "light",
  heading,
  destinationLabel = "Your Destination",
  fromLabel = "From",
  toLabel = "To",
  travelersLabel = "Number of Travelers",
  destinationPlaceholder = "Enter City",
  travelersPlaceholder = "Enter Number",
  buttonLabel = "Search",
  searchIcon,
  className = "",
  gridClassName,
  fieldClassName,
  fieldStyle,
}: SearchFormProps) {
  const [fromDate, setFromDate] = useState<Date | undefined>();
  const [toDate, setToDate] = useState<Date | undefined>();

  const styles = themeStyles[theme];
  const resolvedFieldClassName = fieldClassName ?? styles.field;
  const resolvedFieldStyle = fieldStyle ?? { borderColor: "var(--grey-4)" };

  const defaultGridClassName = showDestination
    ? "w-full grid md:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-6 items-end text-base"
    : "w-full grid md:grid-cols-[1fr_1fr_1fr_1fr] gap-6 items-end text-base";

  return (
    <div
      className={
        theme === "dark"
          ? `w-full flex flex-col items-center gap-6 px-5 md:px-10 lg:px-15 py-6 bg-primary-blue-500 text-white ${className}`.trim()
          : `w-full ${className}`.trim()
      }
    >
      {heading && (
        <h2
          className="text-2xl md:text-[2.5rem] text-center font-bold font-bricolage-grotesque"
        >
          {heading}
        </h2>
      )}

      <div
        className={`${gridClassName ?? defaultGridClassName} ${styles.label}`}
        style={{ fontFamily: theme === "dark" ? "Manrope" : undefined }}
      >
        {showDestination && (
          <FieldGroup label={destinationLabel}>
            <Input
              placeholder={destinationPlaceholder}
              className={resolvedFieldClassName}
              style={resolvedFieldStyle}
              type="text"
            />
          </FieldGroup>
        )}

        <FieldGroup label={fromLabel}>
          <DatePicker
            className={resolvedFieldClassName}
            style={resolvedFieldStyle}
            value={fromDate}
            onChange={setFromDate}
          />
        </FieldGroup>

        <FieldGroup label={toLabel}>
          <DatePicker
            className={resolvedFieldClassName}
            style={resolvedFieldStyle}
            value={toDate}
            onChange={setToDate}
          />
        </FieldGroup>

        <FieldGroup label={travelersLabel}>
          <Input
            placeholder={travelersPlaceholder}
            className={resolvedFieldClassName}
            style={resolvedFieldStyle}
            type="number"
          />
        </FieldGroup>

        <SearchButton
          size="small"
          className={`${styles.button} w-full`}
          label={buttonLabel}
          searchIcon={searchIcon}
        />
      </div>
    </div>
  );
}

"use client";

import React from "react";
import SearchForm from "@/components/Search/SearchForm";
import type { CitySearchFormProps } from "@/types/cities";

export default function CitySearchForm({
  fromLabel = "From",
  toLabel = "To",
  travelersLabel = "Number of Travelers",
  travelersPlaceholder = "Enter Number",
  buttonLabel = "Search",
  className = "",
}: CitySearchFormProps) {
  return (
    <SearchForm
      theme="light"
      fromLabel={fromLabel}
      toLabel={toLabel}
      travelersLabel={travelersLabel}
      travelersPlaceholder={travelersPlaceholder}
      buttonLabel={buttonLabel}
      searchIcon={false}
    />
  );
}

"use client";

import React from "react";
import type { HomeSearchProps } from "@/types/home";
import SearchForm from "@/components/Search/SearchForm";

const HomeSearch: React.FC<HomeSearchProps> = ({ country = "Naija" }) => {
  return (
    <SearchForm
      showDestination
      theme="dark"
      heading={`Experience ${country} like you've never done before`}
    />
  );
};

export default HomeSearch;

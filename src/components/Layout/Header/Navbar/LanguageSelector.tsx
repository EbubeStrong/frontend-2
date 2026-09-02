"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { languages } from "@/data/languages";

function LanguageHeaderSelector() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLanguages = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) return languages;

    return languages.filter((language) =>
      language.toLowerCase().includes(normalizedSearch)
    );
  }, [searchTerm]);

  return (
    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
      <SelectTrigger
        width="auto"
        height="auto"
        className="gap-2 border-0 bg-transparent px-0 py-0 text-base font-semibold text-[#4F4F4F] shadow-none hover:bg-transparent data-[state=open]:border-0"
      >
        <SelectValue placeholder="English" />
      </SelectTrigger>
      <SelectContent
        align="start"
        sideOffset={8}
        className="z-999 w-60 overflow-hidden rounded-[12px] border border-grey-4 bg-white p-0 shadow-lg"
      >
        <div className="flex items-center gap-2 border-b border-grey-4 px-4 py-3">
          <Search className="size-4 text-grey-3" />
          <Input
            placeholder="Search languages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-8 border-0 bg-transparent text-sm shadow-none focus-visible:ring-0"
          />
        </div>
        <div className="max-h-60 overflow-y-auto p-1">
          {filteredLanguages.map((language) => (
            <SelectItem
              key={language}
              value={language}
              className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-dark-500 hover:bg-grey-4 focus:bg-grey-4 focus:text-dark-500"
            >
              {language}
            </SelectItem>
          ))}
        </div>
      </SelectContent>
    </Select>
  );
}

export default LanguageHeaderSelector;

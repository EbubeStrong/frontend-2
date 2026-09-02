"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { findLabel } from "@/lib/profileUtils";

type Option = { value: string; label: string };

export function SearchableMultiSelect({
  options,
  values,
  onChange,
  placeholder,
  className,
  style
}: {
  options: Option[];
  values: string[];
  onChange: (values: string[]) => void;
  placeholder: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const filteredOptions = useMemo(() => {
    const search = query.trim().toLowerCase();
    return search
      ? options.filter((option) => option.label.toLowerCase().includes(search))
      : options;
  }, [options, query]);
  const toggleValue = (value: string) => onChange(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className={cn(
            "w-full flex-wrap justify-between rounded-md bg-transparent text-left outline-none transition h-auto min-w-0 border-2 border-grey-4",
            "hover:bg-transparent hover:text-current hover:border-primary-yellow-500 focus-visible:ring-0 focus-visible:border-primary-yellow-500",
            "flex min-h-9 items-center gap-1 px-2",
            className
          )}
          style={style}
        >
          {values.length === 0 && <span className="text-xs text-grey-3">{placeholder}</span>}
          {values.map((value) => (
            <span key={value} className="inline-flex items-center gap-0.5 rounded bg-grey-4 px-1.5 py-1 text-[10px] font-semibold text-primary-blue-500">
              {findLabel(options, value)}
              <span role="button" tabIndex={0} aria-label={`Remove ${findLabel(options, value)}`} onClick={(event) => { event.preventDefault(); event.stopPropagation(); toggleValue(value); }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.stopPropagation(); toggleValue(value); } }}>
                <X className="h-2.5 w-2.5" strokeWidth={2.5} />
              </span>
            </span>
          ))}
          <ChevronDown className="ml-auto h-3.5 w-3.5 shrink-0 text-grey-3" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="z-120 w-(--radix-popover-trigger-width) p-0 pt-0">
        <div className="flex items-center gap-2 border-b border-grey-4 px-3 py-2">
          <Search className="h-4 w-4 text-grey-3" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder} className="h-7 border-0 px-0 text-xs shadow-none focus-visible:ring-0" />
        </div>
        <div className="mt-2 max-h-48 overflow-y-auto px-3 pb-3">
          {filteredOptions.map((option) => (
            <button key={option.value} type="button" className={`w-full mb-2 rounded px-2 py-2 text-left text-xs ${values.includes(option.value) ? "bg-primary-yellow-500/20 text-primary-blue-500" : "text-black-2 hover:bg-grey-4"}`} onClick={() => toggleValue(option.value)}>
              {option.label}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { findLabel } from "@/lib/profileUtils";

type Option = { value: string; label: string };

export function SearchableProfileSelect({
  options,
  value,
  onChange,
  placeholder,
  className,
  style,
}: {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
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

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-between rounded-md bg-transparent text-left outline-none transition h-auto min-w-0 border-2 border-grey-4",
            "hover:bg-transparent hover:text-current hover:border-primary-yellow-500 focus-visible:ring-0 focus-visible:border-primary-yellow-500",
            className
          )}
          style={style}
        >
          <span
            className={cn(
              "truncate text-sm lg:text-base leading-tight",
              !value && "text-gray-500"
            )}
          >
            {value ? findLabel(options, value) : placeholder}
          </span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-grey-3" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="z-120 w-(--radix-popover-trigger-width) p-2">
        <div className="flex items-center gap-2 border-b border-grey-4 pb-2">
          <Search className="h-4 w-4 text-grey-3" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search..." className="h-7 border-0 px-0 text-xs shadow-none focus-visible:ring-0" />
        </div>
        <div className="mt-2 max-h-48 overflow-y-auto">
          {filteredOptions.map((option) => (
            <button key={option.value} type="button" className="w-full rounded px-2 py-2 text-left text-xs text-black-2 hover:bg-grey-4" onClick={() => { onChange(option.value); setOpen(false); }}>
              {option.label}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

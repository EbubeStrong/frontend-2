import React from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SearchInputProps } from "@/types/ui";

export default function SearchInput({
  placeholder = "Search",
  value,
  onChange,
  className,
  inputClassName,
  searchButtonProps,
  searchButtonLabel = "Search",
}: SearchInputProps) {
  const hasButton = Boolean(searchButtonProps);

  return (
    <div className={cn("flex items-center", className)}>
      <div className={cn("relative flex-1")}>
        <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={cn("h-9 pr-9 text-xs w-full", inputClassName)}
        />
      </div>

      {hasButton ? (
        <div className="ml-3">
          <Button {...searchButtonProps}>{searchButtonProps?.children ?? searchButtonLabel}</Button>
        </div>
      ) : null}
    </div>
  );
}

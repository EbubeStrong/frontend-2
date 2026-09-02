"use client";

import { XIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { FilterChipRowProps } from "@/types/filter";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function FilterChipRow({ chips, className, onRemoveChip }: FilterChipRowProps) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {chips.map((chip) => (
        <Badge
          key={chip.id}
          variant="outline"
          className="inline-flex items-center gap-2 rounded-full border-[#0e2f3c] px-3 py-1 text-[16px] font-normal text-[#0e2f3c]"
        >
          <span>{chip.label}</span>
          {chip.removable ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="size-5 rounded-full p-0 text-[#0e2f3c] hover:bg-transparent hover:text-[#0e2f3c]"
              aria-label={`Remove ${chip.label}`}
              onClick={() => onRemoveChip?.(chip.id)}
            >
              <XIcon className="size-4" />
            </Button>
          ) : null}
        </Badge>
      ))}
    </div>
  );
}
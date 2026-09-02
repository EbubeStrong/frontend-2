"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar } from "./Calendar";
import CalendarIcon from "@/public/svgIcons/CalendarIcon.svg";
import Image from "next/image";
import type { DatePickerProps } from "@/types/ui";
import { Popover, PopoverContent, PopoverTrigger } from "./Popover";
import { Button } from "@/components/ui/Button";

const DatePicker: React.FC<DatePickerProps> = ({
  placeholder = "DD - MM - YYYY",
  className,
  style,
  value,
  onChange,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-between rounded-md bg-transparent text-left outline-none transition h-auto min-w-0",
            "focus-visible:ring-0 focus-visible:border-primary-yellow-500",
            className
          )}
          style={style}
        >
          <span
            className={cn(
              "text-sm lg:text-base leading-tight whitespace-nowrap",
              !value && "text-gray-500"
            )}
          >
            {value ? format(value, "dd-MM-yyyy") : placeholder}
          </span>
          {/* ------ calender icon ------ */}
          <Image
            src={CalendarIcon}
            alt=""
            aria-hidden="true"
            className="h-5 w-5 shrink-0"
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="z-[999]">
        <Calendar
          mode="single"
          selected={value}
          onSelect={(date) => {
            onChange?.(date);
            setOpen(false);
          }}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
};

export default DatePicker;

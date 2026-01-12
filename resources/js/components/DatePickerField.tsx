"use client";

import * as React from "react";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

interface DatePickerFieldProps {
  label: string;
  value: string;
  onChange: (date: string) => void;
  error?: string;
}

export function DatePickerField({
  label,
  value,
  onChange,
  error,
}: DatePickerFieldProps) {
  const selectedDate = value ? new Date(value) : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <Label>{label}</Label>

      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={`h-12 justify-start text-left font-normal ${
              !value && "text-muted-foreground"
            }`}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {value ? format(new Date(value), "yyyy-MM-dd") : "Select date"}
          </Button>
        </PopoverTrigger>

        <PopoverContent
            className="w-auto p-0 overflow-auto scrollbar-none" // add overflow-auto + scrollbar-none
            align="start"
            >
            <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) =>
                onChange(date ? format(date, "yyyy-MM-dd") : "")
                }
                captionLayout="dropdown"
                initialFocus
                className="rounded-md border shadow-sm overflow-auto scrollbar-none" // optional if calendar scrolls
            />
        </PopoverContent>
      </Popover>

      {error && <div className="text-red-500 text-xs">{error}</div>}
    </div>
  );
}

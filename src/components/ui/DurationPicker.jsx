"use client";

import * as React from "react";
import { Clock } from "lucide-react";
import { Button } from "./button";
import { Input } from "./input";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import './DurationPicker.css'

export function DurationPicker({ duration, onDurationChange }) {
  const [open, setOpen] = React.useState(false);
  const [hours, setHours] = React.useState(duration?.hours || 0);
  const [minutes, setMinutes] = React.useState(duration?.minutes || 0);

  const handleConfirm = () => {
    const validHours = Math.min(Math.max(parseInt(hours) || 0, 0), 23);
    const validMinutes = Math.min(Math.max(parseInt(minutes) || 0, 0), 59);
    onDurationChange?.({ hours: validHours, minutes: validMinutes });
    setOpen(false);
  };

  const displayValue = `${hours}h ${minutes}m`;

  return (
    <div className="flex items-center gap-2 text-[#F8FAFC] border-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-[130px] justify-start text-left font-normal text-[#F8FAFC]"
          >
            <Clock className="mr-2 h-4 w-4 opacity-100 text-[#F8FAFC]" />
            {displayValue}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-full flex justify-center items-center flex-col p-2  text-[#F8FAFC] durationPopupContainer"
          align="center"
        >
          <div className="flex gap-2 durationPopupContainer">
            <div className="flex flex-col items-center">
              <label className="text-xs mb-1 w-full">Hours</label>
              <Input
                type="number"
                value={hours}
                min="0"
                max="23"
                onChange={(e) => setHours(e.target.value)}
                className="w-[60px] bg-background text-[#F8FAFC]"
              />
            </div>
            <div className="flex flex-col items-center">
              <label className="text-xs mb-1 w-full">Minutes</label>
              <Input
                type="number"
                value={minutes}
                min="0"
                max="59"
                onChange={(e) => setMinutes(e.target.value)}
                className="w-[60px] bg-background text-[#F8FAFC]"
              />
            </div>
          </div>
          <Button
            onClick={handleConfirm}
            className="mt-2 SubmitbtnsContainer1"
            variant="default"
          >
            Set Duration
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  );
}

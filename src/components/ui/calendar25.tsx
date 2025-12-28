










"use client";

import * as React from "react";
import { Button } from "./button";
import { Calendar } from "./calendar-rac";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./popover";
import CalendarIcon from "../../assets/calenderIcon.svg";

export function Calendar25({ date, onDateChange }) {
  const [open, setOpen] = React.useState(false);


  const [selectedDate, setSelectedDate] = React.useState(
    date instanceof Date && !isNaN(date) ? date : new Date()
  );

  const handleSelect = (newDate) => {
    if (!(newDate instanceof Date) || isNaN(newDate)) return;
    setSelectedDate(newDate);
    onDateChange(newDate);
    setOpen(false);
  };


  const formatDate = (d) => {
    if (!(d instanceof Date) || isNaN(d)) return "Select date";
    const parts = d.toDateString().split(" ");
    return `${parts[1]} ${parts[2]}`;
  };

  return (
    <div className="flex items-center gap-2 calendarMainContainer">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-[200px] justify-start text-left font-normal DateTitle"
          >
            {formatDate(selectedDate)}
            <img src={CalendarIcon} alt="calendar" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            className="rounded-md border visible"
            value={selectedDate}
            onChange={handleSelect}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
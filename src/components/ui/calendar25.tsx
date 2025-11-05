"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "./button"
import { Calendar } from "./calendar-rac"
import { Input } from "./input"
import { Label } from "./label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./popover"
import { DateValue, parseDate, getLocalTimeZone } from "@internationalized/date"
import CalendarIcon from "../../assets/calenderIcon.svg"

export function Calendar25() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState < DateValue | undefined > (undefined)

  return (
    <div className="flex items-center gap-2 calendarMainContainer">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>

          <Button
            variant="outline"
            className="w-[200px] justify-start text-left font-normal DateTitle"
          >
            {date ? date.toString() : "Select date"}
            {/* <ChevronDown className="ml-auto h-4 w-4 opacity-50" /> */}
            <img src={CalendarIcon} />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            className="rounded-md border visible"
            value={date}
            onChange={(newDate: DateValue) => {
              setDate(newDate)
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
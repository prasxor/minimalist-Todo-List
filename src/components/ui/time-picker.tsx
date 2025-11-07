"use client"

import * as React from "react"
import { Clock } from "lucide-react"
import { Button } from "./button"
import { Input } from "./input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./popover"

export function TimePicker() {
  const [open, setOpen] = React.useState(false)
  const [time, setTime] = React.useState("15:00")

  return (
    <div className="flex items-center gap-2 TimerContainer">
      <Popover open={open} onOpenChange={setOpen} >
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="TimerBtn justify-start text-left font-normal"
          >
            <Clock className="mr-2 h-4 w-4 text-foreground opacity-100 clockComp" />
            {time}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-2" align="start">
          <Input
            type="time"
            value={time}
            onChange={(e) => {
              setTime(e.target.value)
              setOpen(false)
            }}
            className="w-[120px] bg-background text-white clockInputComp" style={{ color: "white" }}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
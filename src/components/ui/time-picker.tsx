// "use client"

// import * as React from "react"
// import { Clock } from "lucide-react"
// import { Button } from "./button"
// import { Input } from "./input"
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger, 
// } from "./popover"

// export function TimePicker() {
//   const [open, setOpen] = React.useState(false)
//   const [time, setTime] = React.useState("03:00 PM")
//   const [tempTime, setTempTime] = React.useState("15:00")

//   // Convert 24-hour time (HH:mm) to 12-hour time with AM/PM
//   function formatTimeTo12Hour(time24: string) {
//     const [hourStr, minute] = time24.split(":")
//     let hour = parseInt(hourStr, 10)
//     const ampm = hour >= 12 ? "PM" : "AM"
//     hour = hour % 12
//     if (hour === 0) hour = 12
//     return `${hour.toString().padStart(2, "0")}:${minute} ${ampm}`
//   }

//   // Convert 12-hour time with AM/PM to 24-hour time (HH:mm)
//   function formatTimeTo24Hour(time12: string) {
//     const [timeStr, ampm] = time12.split(" ")
//     let [hour, minute] = timeStr.split(":").map(Number)
//     if (ampm === "PM" && hour !== 12) hour += 12
//     if (ampm === "AM" && hour === 12) hour = 0
//     return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
//   }

//   // Handle changes to the time input (24-hour format)
//   function handleTimeChange(e: React.ChangeEvent<HTMLInputElement>) {
//     setTempTime(e.target.value)
//   }

//   // Confirm button handler to set time and close popover
//   function handleConfirm() {
//     setTime(formatTimeTo12Hour(tempTime))
//     setOpen(false)
//   }

//   return (
//     <div className="flex items-center gap-2 text-[#F8FAFC] border-2">
//       <Popover open={open} onOpenChange={setOpen}>
//         <PopoverTrigger asChild>
//           <Button
//             variant="outline"
//             className="w-[150px] justify-start text-left font-normal text-[#F8FAFC]"
//           >
//             <Clock className="mr-2 h-4 w-4 opacity-100 text-[#F8FAFC]" />
//             {time}
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent className="w-auto p-2 text-[#F8FAFC]" align="start" >
//           <Input
//             type="time"
//             value={tempTime}
//             onChange={handleTimeChange}
//             className="w-[120px] bg-background text-[#F8FAFC]"
//           />
//           <Button 
//             onClick={handleConfirm} 
//             className="mt-2 w-full"
//             variant="default"
//           >
//             Set Time
//           </Button>
//         </PopoverContent>
//       </Popover>
//     </div>
//   )
// }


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
  const [time, setTime] = React.useState("03:00 PM")
  const [tempTime, setTempTime] = React.useState("15:00")

  function formatTimeTo12Hour(time24: string) {
    const [hourStr, minute] = time24.split(":")
    let hour = parseInt(hourStr, 10)
    const ampm = hour >= 12 ? "PM" : "AM"
    hour = hour % 12
    if (hour === 0) hour = 12
    return `${hour.toString().padStart(2, "0")}:${minute} ${ampm}`
  }

  function formatTimeTo24Hour(time12: string) {
    const [timeStr, ampm] = time12.split(" ")
    let [hour, minute] = timeStr.split(":").map(Number)
    if (ampm === "PM" && hour !== 12) hour += 12
    if (ampm === "AM" && hour === 12) hour = 0
    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
  }

  function handleTimeChange(e: React.ChangeEvent<HTMLInputElement>) {
    setTempTime(e.target.value)
  }

  function handleConfirm() {
    setTime(formatTimeTo12Hour(tempTime))
    setOpen(false)
  }

  return (
    <div className="flex items-center gap-2 text-[#F8FAFC] border-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-[150px] justify-start text-left font-normal text-[#F8FAFC]"
          >
            <Clock className="mr-2 h-4 w-4 opacity-100 text-[#F8FAFC]" />
            {time}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full flex justify-center items-center flex-col p-2 text-[#F8FAFC]" align="center">
          <Input
            type="time"
            value={tempTime}
            onChange={handleTimeChange}
            className="w-[120px] mt-0.5 bg-background text-[#F8FAFC]"
          />
          <Button 
            onClick={handleConfirm} 
            className="mt-2 SubmitbtnsContainer1"
            variant="default"
          >
            Set Time
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  )
}
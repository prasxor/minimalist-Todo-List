// "use client"

// import * as React from "react"
// import { ChevronDown } from "lucide-react"
// import { Button } from "./button"
// import { Calendar } from "./calendar-rac"
// import { Input } from "./input"
// import { Label } from "./label"
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "./popover"
// import { DateValue, parseDate, getLocalTimeZone } from "@internationalized/date"
// import CalendarIcon from "../../assets/calenderIcon.svg"

// export function Calendar25() {
//   const [open, setOpen] = React.useState(false)
//   const [date, setDate] = React.useState < DateValue | undefined > (undefined)

//   return (
//     <div className="flex items-center gap-2 calendarMainContainer">
//       <Popover open={open} onOpenChange={setOpen}>
//         <PopoverTrigger asChild>
//           <Button
//             variant="outline"
//             className="w-[200px] justify-start text-left font-normal DateTitle"
//           >
//             {date ? date.toString() : "Select date"}
//             {/* <ChevronDown className="ml-auto h-4 w-4 opacity-50" /> */}
//             <img src={CalendarIcon} />
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent className="w-auto p-0" align="start">
//           <Calendar
//             className="rounded-md border visible"
//             value={date}
//             onChange={(newDate: DateValue) => {
//               setDate(newDate)
//               setOpen(false)
//             }}
//           />
//         </PopoverContent>
//       </Popover>
//     </div>
//   )
// }


// export function Calendar25({ date, onDateChange }) {
//   const [open, setOpen] = React.useState(false);
//   const [selectedDate, setSelectedDate] = React.useState(date);

//   const handleSelect = (newDate) => {
//     setSelectedDate(newDate);
//     onDateChange(newDate); // send to parent
//     setOpen(false);
//   };

//   return (
//     <div className="flex items-center gap-2 calendarMainContainer">
//       <Popover open={open} onOpenChange={setOpen}>
//         <PopoverTrigger asChild>
//           <Button
//             variant="outline"
//             className="w-[200px] justify-start text-left font-normal DateTitle"
//           >
//             {selectedDate ? new Date(selectedDate).toDateString().split(" ").slice(1, 3).join(" ") : "Select date"}
//             <img src={CalendarIcon} />
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent className="w-auto p-0" align="start">
//           <Calendar
//             className="rounded-md border visible"
//             value={selectedDate}
//             onChange={handleSelect}
//           />
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// }


// "use client";

// import * as React from "react";
// import { Button } from "./button";
// import { Calendar } from "./calendar-rac";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "./popover";
// import CalendarIcon from "../../assets/calenderIcon.svg";

// export function Calendar25({ date, onDateChange }) {
//   const [open, setOpen] = React.useState(false);
//   const [selectedDate, setSelectedDate] = React.useState(date || new Date());

//   const handleSelect = (newDate) => {
//     if (!newDate) return;
//     setSelectedDate(newDate);
//     onDateChange(newDate); // send to parent
//     setOpen(false);
//   };

//   // Format date -> e.g., "Nov 10"
//   const formattedDate = selectedDate
//     ? new Date(selectedDate).toDateString().split(" ").slice(1, 3).join(" ")
//     : "Select date";

//   return (
//     <div className="flex items-center gap-2 calendarMainContainer">
//       <Popover open={open} onOpenChange={setOpen}>
//         <PopoverTrigger asChild>
//           <Button
//             variant="outline"
//             className="w-[200px] justify-start text-left font-normal DateTitle"
//           >
//             {formattedDate}
//             <img src={CalendarIcon} alt="calendar" />
//           </Button>
//         </PopoverTrigger>

//         <PopoverContent className="w-auto p-0" align="start">
//           <Calendar
//             className="rounded-md border visible"
//             value={selectedDate}
//             onChange={handleSelect}
//           />
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// }


"use client";

import * as React from "react";
import { Button } from "./button";
import { Calendar } from "./calendar-rac"; // use your internal calendar
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./popover";
import CalendarIcon from "../../assets/calenderIcon.svg";

export function Calendar25({ date, onDateChange }) {
  const [open, setOpen] = React.useState(false);

  // always store as Date object internally
  const [selectedDate, setSelectedDate] = React.useState(
    date instanceof Date && !isNaN(date) ? date : new Date()
  );

  const handleSelect = (newDate) => {
    if (!(newDate instanceof Date) || isNaN(newDate)) return; // invalid -> ignore
    setSelectedDate(newDate);
    onDateChange(newDate); // notify parent
    setOpen(false);
  };

  // format safely (Nov 10)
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
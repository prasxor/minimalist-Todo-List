// import { useState, useEffect } from "react";
// import "./DigitalClock.css"

// export default function DigitalClock() {
//   const [time, setTime] = useState(getCurrentTime());

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTime(getCurrentTime());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   function getCurrentTime() {
//     const date = new Date();
//     let hours = date.getHours();
//     const minutes = date.getMinutes();
//     const seconds = date.getSeconds();
//     // const ampm = hours >= 12 ? "PM" : "AM";

//     hours = hours % 12 || 12; 
//     // return `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)} ${ampm}`;
//     return `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
//   }

//   function formatTime(num) {
//     return num < 10 ? `0${num}` : num;
//   }

//   return (
//     <div className="container">
//       <h1 className="time">{time}</h1>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import "./DigitalClock.css";

export default function DigitalClock() {
  const [time, setTime] = useState(getCurrentTime());

  useEffect(() => {
    // Runs every 200ms for smoother and accurate updates
    const timer = setInterval(() => {
      setTime(getCurrentTime());
    }, 200);

    return () => clearInterval(timer);
  }, []);

  function getCurrentTime() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12; 
    return `${format(hours)}:${format(minutes)}:${format(seconds)} ${format(ampm)}`;
  }

  function format(num) {
    return num < 10 ? `0${num}` : num;
  }

  return (
    <div className="container">
      <h1 className="time">{time}</h1>
    </div>
  );
}
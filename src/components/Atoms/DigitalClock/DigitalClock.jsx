
import { useState, useEffect } from "react";
import "./DigitalClock.css";

export default function DigitalClock() {
  const [time, setTime] = useState(getCurrentTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getCurrentTime());
    }, 1000);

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
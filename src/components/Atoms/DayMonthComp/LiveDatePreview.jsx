import { useState, useEffect } from "react";
import "./LiveDatePreview.css"

export default function LiveDatePreview() {
  const [dateString, setDateString] = useState(getFormattedDate());

  useEffect(() => {
    const interval = setInterval(() => {
      setDateString(getFormattedDate());
    }, 1000 * 60); 

    return () => clearInterval(interval);
  }, []);

  function getFormattedDate() {
    const now = new Date();
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return now.toLocaleDateString("en-US", options);
  }

  return (
    <div className="container">
      <h2 className="Day">{dateString}</h2>
    </div>
  );
}


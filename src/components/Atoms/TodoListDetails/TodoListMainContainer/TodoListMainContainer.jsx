

import React, { useState, useEffect } from "react";
import "./TodoListMainContainer.css";
import DateTags from "../Tags/DateTags/DateTags";
import CircleBtn from "../../Buttons/CircleBtn/CircleBtn";
import playBtn from "../../../../assets/playBtn.svg";
import pauseBtn from "../../../../assets/pause.svg";
import CloseBtn from "../../../../assets/CloseBtn.svg";
import RestartBtn from "../../../../assets/RestartBtn.svg";
import CheckBox from "../../CheckBox/CheckBox";

const TodoListMainContainer = ({ importantTagColor, id, title, duration, time, onPlay, onRestart, onDelete, onComplete }) => {

  const [isCompleted, setIsCompleted] = useState(false);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    const handleTimerStart = (event) => {
      if (event.detail && event.detail.duration) {
        setIsTimerRunning(true);
      }
    };

    const handleTimerStop = () => {
      setIsTimerRunning(false);
    };

    window.addEventListener("startStopwatch", handleTimerStart);
    window.addEventListener("timerStopped", handleTimerStop);

    return () => {
      window.removeEventListener("startStopwatch", handleTimerStart);
      window.removeEventListener("timerStopped", handleTimerStop);
    };
  }, []);

  const handleCheckboxChange = (e) => {
    setIsCompleted(e.target.checked);
    onComplete(e.target.checked);
  };

  const handlePlayClick = () => {
    if (isTimerRunning) {
      setIsTimerRunning(false);
      window.dispatchEvent(new Event("pauseTimer"));
    } else {
      onPlay(duration);
      setIsTimerRunning(true);
    }
  };

  const handleRestartClick = () => {
    setIsTimerRunning(false);
    window.dispatchEvent(new Event("pauseTimer"));
    onRestart();
  };
  return (
    <div className="TodoListSubMainContainer">
      <div className="importantTag" style={{ backgroundColor: importantTagColor }}></div>

      <div className="TodoListContext">
        <div className="TodoListContextRadio">
          <CheckBox id={id} checked={isCompleted} onChange={handleCheckboxChange} />

        </div>

        <div className="TodoListContextTitles">
          <h3 style={{
            textDecoration: isCompleted ? "line-through" : "none",
            color: isCompleted ? "#888" : "#fff",
            transition: "all 0.2s ease",
          }}>{title}</h3>
          <div className="TodoListContextTags">
            {/* <DateTags data={date} /> */}
            <DateTags data={time} />
            <p className="HashtagContext">
              <span>
                {duration?.hours || duration?.minutes
                  ? `${duration.hours > 0 ? `${duration.hours}h ` : ""}${duration.minutes > 0 ? `${duration.minutes}m` : ""}`
                  : ""}

              </span>
            </p>


          </div>
        </div>
      </div>

      <div className="TodolistRightContainer">
        <CircleBtn img={isTimerRunning ? pauseBtn : playBtn} bgc={"#0F3F40"} onClick={handlePlayClick} />
        <CircleBtn img={RestartBtn} bgc={"#242E4C"} onClick={handleRestartClick} />
        <CircleBtn img={CloseBtn} bgc={"#4B1120"} onClick={onDelete} />
      </div>
    </div>
  );
};

export default TodoListMainContainer;
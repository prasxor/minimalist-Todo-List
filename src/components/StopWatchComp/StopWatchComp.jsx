// import React from 'react'
// import "./StopWatchComp.css"
// import Pause from "../../assets/pause.svg"
// import stopwatchPlus from "../../assets/stopwatchPlus.svg"
// import FullScreen from "../../assets/Fullscren.svg"
// import closeIcon from "../../assets/closeIcon.svg"
// import StopWatchBtn from '../Atoms/StopWatchBtns/StopWatchBtn'
// import StopWatchTimer from '../StopWatchTimer/StopWatchTimer'
// import { Switch } from "@/components/ui/switch";


// const StopWatchComp = () => {
//     return (
//         <div className='stopWatchCompMainContainer'><div className="StopWatchTopContainer">
//             <StopWatchTimer />
//         </div>
//             <div className="StopWatchmiddleContainer">
//                 <StopWatchBtn img={closeIcon} color={'darkred'} />
//                 <StopWatchBtn img={Pause} color={'purple'} />
//             </div>
//             <div className="StopWatchbottomContainer">
//                 <img src={stopwatchPlus} alt="" />
//                 <div className='stopwatchToggle'>

//                 <Switch size="small">
//                     <Switch.Control label="Option 1" value="opt1" />
//                     <Switch.Control label="Option 2" value="opt2" defaultChecked />
//                 </Switch>
//                 </div>
//                 <img src={FullScreen} alt="" />
//             </div></div>
//     )
// }

// export default StopWatchComp


import React, { useState, useEffect, useRef } from "react";
import "./StopWatchComp.css";
import { CircularProgress, CircularProgressLabel } from "@chakra-ui/react";
import StopWatchBtn from "../Atoms/StopWatchBtns/StopWatchBtn";
import plusAdd from "../../assets/stopwatchplus.svg"
import closeBtn from "../../assets/closeIcon.svg"
import playBtn from "../../assets/playBtnBig.svg";
import pauseBtn from "../../assets/pause.svg";
import expandBtn from "../../assets/fullscren.svg";
import StopWatchIcon from "../../assets/stopwatchIcon.svg";
import TimerIcon from "../../assets/TimerIcon.svg";


const StopWatchComp = () => {
    const [mode, setMode] = useState("stopwatch"); // stopwatch | timer
    const [isRunning, setIsRunning] = useState(false);
    const [time, setTime] = useState(0); // ms for stopwatch
    const [duration, setDuration] = useState(60000); // 1min default
    const intervalRef = useRef(null);

    useEffect(() => {
        if (!isRunning) return;

        intervalRef.current = setInterval(() => {
            setTime((prev) => {
                if (mode === "timer") {
                    if (prev <= 0) {
                        clearInterval(intervalRef.current);
                        setIsRunning(false);
                        return 0;
                    }
                    return prev - 10; // countdown
                }
                return prev + 10; // stopwatch
            });
        }, 10);

        return () => clearInterval(intervalRef.current);
    }, [isRunning, mode]);

    const reset = () => {
        clearInterval(intervalRef.current);
        setIsRunning(false);
        setTime(mode === "timer" ? duration : 0);
    };

    const formatTime = (ms) => {
        const total = Math.floor(ms / 1000);
        const m = String(Math.floor(total / 60)).padStart(2, "0");
        const s = String(total % 60).padStart(2, "0");
        const milli = String(ms % 1000).slice(0, 2).padStart(2, "0");
        return mode === "stopwatch" ? `${m}:${s}:${milli}` : `${m}:${s}`;
    };

    const progress = mode === "timer" ? (time / duration) * 100 : 100;

    const handleAddTime = () => {
        const sec = prompt("Enter seconds:");
        if (!sec) return;
        const newDuration = Number(sec) * 1000;
        setDuration(newDuration);
        setTime(newDuration);
    };

    return (
        <div className="stopWatchCompMainContainer">
            {/* TOP DISPLAY */}
            <div className="StopWatchTopContainer">
                <CircularProgress value={progress} size="150px" borderRadius="50%">
                    <CircularProgressLabel
                        fontSize="32px"
                        fontWeight={600}
                        fontFamily="Inter"
                        color="white"
                    >
                        {formatTime(time)}
                    </CircularProgressLabel>
                </CircularProgress>
            </div>

            {/* MIDDLE ACTION BUTTONS */}
            <div className="StopWatchmiddleContainer">
                <StopWatchBtn img={closeBtn} color="darkred" onClick={reset} />
                <StopWatchBtn
                    img={isRunning ? pauseBtn : playBtn}
                    color="purple"
                    onClick={() => setIsRunning(!isRunning)}
                />
            </div>

            {/* BOTTOM OPTIONS */}
            <div className="StopWatchbottomContainer">
                <div className="addTimeBtn">
                {mode === "timer" && (
                    <button onClick={handleAddTime} className="addTimeBtn"><img src={plusAdd} alt="add timer" /></button>
                )}
                </div>

                {/* Toggle */}
                {/* <div className="stopwatchToggle">
          <label className="switch">
            <input
              type="checkbox"
              checked={mode === "timer"}
              onChange={(e) =>
                setMode(e.target.checked ? "timer" : "stopwatch")
              }
            />
            <span className="slider" />
          </label>
        </div> */}

                <div className="stopwatchToggle">
                    <div className="toggleContainer">
                        <div
                            className={`toggleIndicator ${mode === "stopwatch" ? "left" : "right"}`}
                        />

                        <img
                            src={StopWatchIcon}
                            className={`toggleIcon ${mode === "stopwatch" ? "active" : ""}`}
                            onClick={() => setMode("stopwatch")}
                        />

                        <img
                            src={TimerIcon}
                            className={`toggleIcon ${mode === "timer" ? "active" : ""}`}
                            onClick={() => setMode("timer")}
                        />
                    </div>
                </div>

                <button className="fullscreenBtn">
                    <img src={expandBtn} alt="expand" />
                </button>
            </div>
        </div>
    );
};

export default StopWatchComp;
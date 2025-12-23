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
    const [tick, setTick] = useState(0);
    const [startTime, setStartTime] = useState(null);
    const [elapsed, setElapsed] = useState(0);
    const topRef = useRef(null);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const toggleFullscreen = async () => {
        try {
            const doc = document;
            const isFs = doc.fullscreenElement || doc.webkitFullscreenElement || null;

            if (isFs) {
                if (doc.exitFullscreen) await doc.exitFullscreen();
                else if (doc.webkitExitFullscreen) await doc.webkitExitFullscreen();
                setIsFullscreen(false);
                return;
            }

            const el = topRef.current;
            if (!el) return;
            if (el.requestFullscreen) await el.requestFullscreen();
            else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
            setIsFullscreen(true);
        } catch (e) {
            console.warn("Fullscreen toggle failed", e);
        }
    };
    const circleSize = isFullscreen ? "600px" : "150px";
    const labelFont = isFullscreen ? "128px" : "32px";
    const thickness = "4px";

    useEffect(() => {
    if (!isRunning) return;

    let start = Date.now();
    let previous = time;

    const loop = setInterval(() => {
        const now = Date.now();
        const diff = now - start;

        if (mode === "timer") {
            const updated = previous - diff;
            if (updated <= 0) {
                setTime(0);
                setIsRunning(false);
                clearInterval(loop);
                return;
            }
            setTime(updated);
        } else {
            setTime(previous + diff);
        }
    }, 100); // refresh UI every 100ms

    return () => clearInterval(loop);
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
        // const milli = String(ms % 1000).slice(0, 2).padStart(2, "0");
        return mode === "stopwatch" ? `${m}:${s}` : `${m}:${s}`;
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
            <div className="StopWatchTopContainer" ref={topRef} style={isFullscreen ? {position: "relative"} : {}}>
                {isFullscreen && (
                    <button
                        className="minimizeBtn"
                        onClick={toggleFullscreen}
                        style={{
                            position: "absolute",
                            top: "20px",
                            right: "20px",
                            zIndex: 1000,
                            background: "#8B5CF6",
                            color: "white",
                            border: "none",
                            borderRadius: "50%",
                            width: "40px",
                            height: "40px",
                            fontSize: "20px",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        −
                    </button>
                )}

                <CircularProgress value={progress + tick + 0} size={circleSize} thickness={thickness} capIsRound borderRadius="50%">
                    <CircularProgressLabel
                        fontSize={labelFont}
                        fontWeight={600}
                        fontFamily="Inter"
                        color="white"
                    >
                        {formatTime(time)}
                    </CircularProgressLabel>
                </CircularProgress>

                {isFullscreen && (
                    <button
                        onClick={() => setIsRunning(!isRunning)}
                        style={{
                            position: "absolute",
                            bottom: "40px",
                            left: "50%",
                            transform: "translateX(-50%)",
                            zIndex: 1000,
                            background: "rgba(0,0,0,0.4)",
                            border: "none",
                            borderRadius: "12px",
                            padding: "18px",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <img src={isRunning ? pauseBtn : playBtn} alt="play-pause" style={{ width: "48px", height: "48px" }} />
                    </button>
                )}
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

                <button className="fullscreenBtn" onClick={toggleFullscreen}>
                    <img src={expandBtn} alt="expand" />
                </button>
            </div>
        </div>
    );
};

export default StopWatchComp;
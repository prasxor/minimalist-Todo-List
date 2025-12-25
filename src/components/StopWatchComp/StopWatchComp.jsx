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
import TimerModal from "./TimerModal";
import restartIcon from "../../assets/RestartBtn.svg";
import clearIcon from "../../assets/CloseBtn.svg";
import plusAdd from "../../assets/stopwatchplus.svg"
// import closeBtn from "../../assets/closeIcon.svg"
import playBtn from "../../assets/playBtnBig.svg";
import pauseBtn from "../../assets/pause.svg";
import expandBtn from "../../assets/fullscren.svg";
import StopWatchIcon from "../../assets/stopwatchIcon.svg";
import TimerIcon from "../../assets/TimerIcon.svg";


const StopWatchComp = () => {
    const [mode, setMode] = useState("stopwatch"); // stopwatch | timer
    
    // Stopwatch state
    const [stopwatchTime, setStopwatchTime] = useState(0);
    const [stopwatchRunning, setStopwatchRunning] = useState(false);
    
    // Timer state
    const [timerDuration, setTimerDuration] = useState(60000); // 1min default
    const [timerRemaining, setTimerRemaining] = useState(0);
    const [timerRunning, setTimerRunning] = useState(false);
    
    // UI state
    const intervalRef = useRef(null);
    const [tick, setTick] = useState(0);
    const [startTime, setStartTime] = useState(null);
    const [elapsed, setElapsed] = useState(0);
    const topRef = useRef(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showTimerModal, setShowTimerModal] = useState(false);
    const [showNotification, setShowNotification] = useState(false);
    const [notificationTime, setNotificationTime] = useState("");

    // Listen for startStopwatch event from todo items
    useEffect(() => {
        const handleStartStopwatch = (event) => {
            const { duration } = event.detail;
            if (duration && (duration.hours > 0 || duration.minutes > 0)) {
                const ms = (duration.hours * 3600 + duration.minutes * 60) * 1000;
                setMode("timer");
                setTimerDuration(ms);
                setTimerRemaining(ms);
                setTimerRunning(true);
            }
        };

        const handlePauseTimer = () => {
            setTimerRunning(false);
            window.dispatchEvent(new Event("timerStopped"));
        };

        window.addEventListener("startStopwatch", handleStartStopwatch);
        window.addEventListener("pauseTimer", handlePauseTimer);

        return () => {
            window.removeEventListener("startStopwatch", handleStartStopwatch);
            window.removeEventListener("pauseTimer", handlePauseTimer);
        };
    }, []);

    
    const playNotificationSound = () => {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            const ctx = new AudioCtx();
            const now = ctx.currentTime;

            const beep = (freq, startOffset, duration) => {
                const o = ctx.createOscillator();
                const g = ctx.createGain();
                o.type = 'sine';
                o.frequency.setValueAtTime(freq, now + startOffset);
                g.gain.setValueAtTime(0.0001, now + startOffset);
                g.gain.exponentialRampToValueAtTime(0.18, now + startOffset + 0.01);
                g.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration - 0.02);
                o.connect(g);
                g.connect(ctx.destination);
                o.start(now + startOffset);
                o.stop(now + startOffset + duration);
            };


            beep(1000, 0, 0.12); 
            beep(780, 0.18, 0.12); 
            setTimeout(() => {
                try { ctx.close(); } catch (e) {}
            }, 600);
        } catch (e) {
            console.warn('Notification sound failed', e);
        }
    };
    
    // Convenience getters
    const isRunning = mode === "stopwatch" ? stopwatchRunning : timerRunning;
    const time = mode === "stopwatch" ? stopwatchTime : timerRemaining;
    const duration = timerDuration;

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
    const labelFont = isFullscreen ? "85px" : "21px";
    const thickness = "4px";

    // Stopwatch timer - runs independently
    useEffect(() => {
        if (!stopwatchRunning) return;

        let start = Date.now();
        let previousTime = stopwatchTime;

        const loop = setInterval(() => {
            const now = Date.now();
            const diff = now - start;
            setStopwatchTime(previousTime + diff);
        }, 100);

        return () => clearInterval(loop);
    }, [stopwatchRunning, stopwatchTime]);

    // Timer countdown - runs independently
    useEffect(() => {
        if (!timerRunning) return;

        let start = Date.now();
        let previousTime = timerRemaining;

        const loop = setInterval(() => {
            const now = Date.now();
            const diff = now - start;
            const updated = previousTime - diff;

            if (updated <= 0) {
                setTimerRemaining(0);
                setTimerRunning(false);
                const nowStr = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
                setNotificationTime(nowStr);
                setShowNotification(true);
                // play a short alert sound
                try { playNotificationSound(); } catch (e) { console.warn(e); }
                // Auto-dismiss notification after 5 seconds
                setTimeout(() => setShowNotification(false), 5000);
                clearInterval(loop);
                return;
            }
            setTimerRemaining(updated);
        }, 100);

        return () => clearInterval(loop);
    }, [timerRunning, timerRemaining]);

    const reset = () => {
        clearInterval(intervalRef.current);
        if (mode === "timer") {
            setTimerRunning(false);
            setTimerRemaining(timerDuration);
        } else {
            setStopwatchRunning(false);
            setStopwatchTime(0);
        }
    };

    const clearTimer = () => {
        clearInterval(intervalRef.current);
        setTimerRunning(false);
        setTimerRemaining(0);
        setTimerDuration(0);
    };

    const formatTime = (ms) => {
        const total = Math.floor(ms / 1000);
        const h = Math.floor(total / 3600);
        const m = Math.floor((total % 3600) / 60);
        const s = total % 60;
        const mm = String(m).padStart(2, "0");
        const ss = String(s).padStart(2, "0");
        if (h > 0) {
            const hh = String(h).padStart(2, "0");
            return `${hh}:${mm}:${ss}`;
        }
        return `${mm}:${ss}`;
    };

    const progress = mode === "timer" ? (time / duration) * 100 : 100;

    const handleAddTime = () => {
        // fallback quick-add seconds
        const sec = prompt("Enter seconds:");
        if (!sec) return;
        const newDuration = Number(sec) * 1000;
        setTimerDuration(newDuration);
        setTimerRemaining(newDuration);
    };

    const handlePlayPause = () => {
        if (mode === "timer" && (!timerRemaining || timerRemaining <= 0)) {
            setShowTimerModal(true);
            return;
        }
        if (mode === "stopwatch") {
            setStopwatchRunning(prev => !prev);
        } else {
            setTimerRunning(prev => !prev);
        }
    };

    const handleModalDone = (ms) => {
        if (!ms || ms <= 0) return;
        setTimerDuration(ms);
        setTimerRemaining(ms);
        setTimerRunning(true);
    };

    const handleModalClose = () => setShowTimerModal(false);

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
                        onClick={handlePlayPause}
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

                <TimerModal isOpen={showTimerModal} onClose={handleModalClose} onDone={handleModalDone} />

                {/* macOS-style Notification (placed inside fullscreen container so it shows in fullscreen) */}
                {showNotification && (
                    <div className="macos-notification">
                        <div className="notification-left">
                            <img src={StopWatchIcon} alt="app" className="notification-app-icon" />
                        </div>
                        <div className="notification-content">
                            <div className="notification-title">Timer Hit Zero</div>
                            <div className="notification-message">What’s next on your list?</div>
                        </div>
                        <div className="notification-time">{notificationTime}</div>
                        <button 
                            className="notification-close" 
                            onClick={() => setShowNotification(false)}
                            aria-label="close"
                        >
                            ✕
                        </button>
                    </div>
                )}
            </div>

            {/* MIDDLE ACTION BUTTONS */}
            <div className="StopWatchmiddleContainer">
                <StopWatchBtn img={mode === "timer" && !isRunning ? clearIcon : restartIcon} color="darkred" onClick={() => {
                    // If timer mode and currently paused, clear the timer. Otherwise perform reset behavior.
                    if (mode === "timer" && !isRunning) {
                        clearTimer();
                    } else {
                        reset();
                    }
                }} />
                <StopWatchBtn
                    img={isRunning ? pauseBtn : playBtn}
                    color="purple"
                    onClick={handlePlayPause}
                />
            </div>

            {/* BOTTOM OPTIONS */}
            <div className="StopWatchbottomContainer">
                <div className="addTimeBtn">
                {/* {mode === "timer" && (
                    <button onClick={handleAddTime} className="addTimeBtn"><img src={plusAdd} alt="add timer" /></button>
                )} */}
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

            {/* duplicate notification removed (rendered inside `StopWatchTopContainer`) */}
        </div>
    );
};

export default StopWatchComp;
import React, { useState, useEffect } from "react";
import "./StopWatchComp.css";

const TimerModal = ({ isOpen, onClose, onDone }) => {
  const [hrs, setHrs] = useState("");
  const [mins, setMins] = useState("");
  const [secs, setSecs] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setHrs("");
      setMins("");
      setSecs("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDone = () => {
    const h = Math.max(0, Number(hrs) || 0);
    const m = Math.max(0, Math.min(59, Number(mins) || 0));
    const s = Math.max(0, Math.min(59, Number(secs) || 0));
    const totalMs = ((h * 3600) + (m * 60) + s) * 1000;
    if (totalMs > 0) onDone(totalMs);
  };

  return (
    <div className="sw-modal-overlay">
      <div className="sw-modal">
        <button className="sw-modal-close" onClick={onClose}>✕</button>
        <h3 className="sw-modal-title">Set Timer</h3>
        <div className="sw-modal-inputs">
          <div className="sw-input-group">
          
            <input placeholder="Hrs" type="number" min="0" value={hrs} onChange={e => setHrs(e.target.value)} />
          </div>
          <div className="sw-input-group">
           
            <input placeholder="Mins" type="number" min="0" max="59" value={mins} onChange={e => setMins(e.target.value)} />
          </div>
          <div className="sw-input-group">
          
            <input placeholder="Secs" type="number" min="0" max="59" value={secs} onChange={e => setSecs(e.target.value)} />
          </div>
        </div>

        <div className="sw-modal-actions">
          <button className="sw-btn sw-btn-secondary" onClick={onClose}>Cancel</button>
          <button className="sw-btn sw-btn-primary" onClick={() => { handleDone(); onClose(); }}>Done</button>
        </div>
      </div>
    </div>
  );
};

export default TimerModal;

// import React from 'react'
import "./StopWatchBtn.css"



const StopWatchBtn = ({ img, color, onClick }) => {
  const bg = color === "darkred" ? "#4D1B28" : "#8B5CF6";
  return (
    <button className="StopWatchBtnContainer" onClick={onClick} style={{ background: bg }}>
      <img src={img} alt="" />
    </button>
  );
};

export default StopWatchBtn;
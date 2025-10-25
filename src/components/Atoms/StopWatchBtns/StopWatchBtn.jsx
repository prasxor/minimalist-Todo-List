import React from 'react'
import "./StopWatchBtn.css"

const StopWatchBtn = ({img,color}) => {
let updatedColors;
if (color==="darkred"){
  updatedColors = "#4D1B28"
}
else {
  updatedColors = "#8B5CF6"
}

  return (
    <button className='StopWatchBtnContainer' style={{background: updatedColors}}>
        <img src={img} alt="" />
    </button>
  )
}

export default StopWatchBtn
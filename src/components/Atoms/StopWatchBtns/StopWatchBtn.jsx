import React from 'react'
import "./StopWatchBtn.css"

const StopWatchBtn = ({img}) => {
  return (
    <button className='StopWatchBtnContainer'>
        <img src={img} alt="" />
    </button>
  )
}

export default StopWatchBtn
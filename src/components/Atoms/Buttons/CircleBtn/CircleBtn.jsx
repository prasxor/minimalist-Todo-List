import React from 'react'
import "./CircleBtn.css"

const CircleBtn = ({img, bgc}) => {
  return (
    <button className='CircleBtnContainer' style={{backgroundColor : bgc}}>
        <img src={img} alt="" />
    </button>
  )
}

export default CircleBtn
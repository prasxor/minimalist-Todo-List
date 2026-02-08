import React from 'react'
import "./CircleBtn.css"

const CircleBtn = ({img, bgc, onClick}) => {
  return (
    <button className='CircleBtnContainer' style={{backgroundColor : bgc}} onClick={onClick}>
        <img src={img} alt="image" />
    </button>
  )
}

export default CircleBtn
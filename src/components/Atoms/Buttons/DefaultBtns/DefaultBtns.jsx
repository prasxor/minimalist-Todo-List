import React from 'react'
import "./DefaultBtns.css"
import calendarIcon from "../../../../assets/calenderIcon.svg"

const DefaultBtns = ({title, img}) => {
  return (
    <button className='DefaultbtnsContainer'>
        <img src={calendarIcon} alt="" />
        Oct 15, 2025 
    </button>
  )
}

export default DefaultBtns
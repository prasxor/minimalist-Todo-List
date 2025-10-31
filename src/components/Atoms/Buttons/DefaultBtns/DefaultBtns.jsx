import React from 'react'
import "./DefaultBtns.css"



const DefaultBtns = ({ title, img }) => {
  return (
    <button className='DefaultbtnsContainer'>
      {img &&
        <img src={img} alt="" />}
      {title}
    </button>
  )
}

export default DefaultBtns
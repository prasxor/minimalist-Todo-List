import React from 'react'
import "./SubmitBtn.css"
import plus from "../../../../assets/add(plus).svg"

const SubmitBtn = () => {
  return (
    <button className='SubmitbtnsContainer'>
            <img src={plus} alt="image" />
            Add Task
        </button>
  )
}

export default SubmitBtn
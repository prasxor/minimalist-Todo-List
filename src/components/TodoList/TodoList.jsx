import React from 'react'
import "./TodoList.css"
import DropDown from "../../assets/dropDown.svg"

const TodoList = () => {
  return (
    <div className='TodoListMainContainer'>
      <div className="upperContainer">
        <div className="upperCotainerLeft">
          <h2>Your Tasks</h2>
          <div className='todoListNotification'>
            <p>3</p>
          </div>
        </div>
        <div className="upperCotainerRight">
          <img src={DropDown} alt="" />
        </div>
      </div>
      <div className="bottomContainer">

      </div>
    </div>
  )
}

export default TodoList
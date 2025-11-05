import React from 'react'
import "./TodoList.css"
import DropDown from "../../assets/dropDown.svg"
import TodoListMainContainer from '../Atoms/TodoListDetails/TodoListMainContainer/TodoListMainContainer'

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
    <TodoListMainContainer importantTagColor={"#FF0000"} id={"cbx1"}/>
    <TodoListMainContainer importantTagColor={"#F59E0B"} id={"cbx2"}/>
    <TodoListMainContainer importantTagColor={"#10B981"} id={"cbx3"}/>
    {/* <TodoListMainContainer/> */}
      </div>
      
    </div>
    
  )
}

export default TodoList
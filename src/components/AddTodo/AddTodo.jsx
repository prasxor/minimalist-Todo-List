import React from 'react'
import "./AddTodo.css"
import DefaultBtns from '../Atoms/Buttons/DefaultBtns/DefaultBtns'
import SubmitBtn from '../Atoms/Buttons/SubmitBtn/SubmitBtn'

const AddTodo = () => {
  return (
    <form className='AddTodoMainContainer'>
      <div className='AddTodoFirstContainer'>
        <div className='AddTodoFirstContainerHeading'>
          <h3>QUICK ADD</h3>
        </div>
        <div className='AddTodoFirstContainerInputs'>
          <input type="text" placeholder="What's on your mind?" />
        </div>
      </div>
      <div className='AddTodoSecondTags'>
        <div className="TagsBtns">
          <DefaultBtns />
          <DefaultBtns />
          <DefaultBtns />
          <DefaultBtns />
        </div>
        <div className='AddTodoSecondSubmitBtn'>
          <SubmitBtn />
        </div>
      </div>
    </form>
  )
}

export default AddTodo
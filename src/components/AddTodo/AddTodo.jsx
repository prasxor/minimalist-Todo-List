import React from 'react'
import "./AddTodo.css"
import DefaultBtns from '../Atoms/Buttons/DefaultBtns/DefaultBtns'
import SubmitBtn from '../Atoms/Buttons/SubmitBtn/SubmitBtn'
import AddTodoImportantBtn from '../Atoms/Buttons/AddTodoImportantBtn/AddTodoImportantBtn'

import { Calendar25 } from "../../components/ui/calendar25";
import { TimePicker } from "../../components/ui/time-picker";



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
          <div className="inline-flex items-center">
            <Calendar25 />
            
          </div>
          <div className="inline-flex items-center">
            <TimePicker className="text-white"  style={{ color: "white" }}/>
          </div>
          <AddTodoImportantBtn important={"High"} bgColor={"#ff000077"} mainColor={"#FF0000"}/>
          <AddTodoImportantBtn important={"Medium"} bgColor={"#f59f0b71"} mainColor={"#F59E0B"}/>
          <AddTodoImportantBtn important={"Low"} bgColor={"#10b98173"} mainColor={"#10B981"}/>
          <DefaultBtns title={"#Tags"}/>
        </div>
        <div className='AddTodoSecondSubmitBtn'>
          <SubmitBtn />
        </div>
      </div>
    </form>
  )
}

export default AddTodo
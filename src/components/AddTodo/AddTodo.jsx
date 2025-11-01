import React from 'react'
import "./AddTodo.css"
import DefaultBtns from '../Atoms/Buttons/DefaultBtns/DefaultBtns'
import SubmitBtn from '../Atoms/Buttons/SubmitBtn/SubmitBtn'
import AddTodoImportantBtn from '../Atoms/Buttons/AddTodoImportantBtn/AddTodoImportantBtn'

// assests imports 
import calendarIcon from "../../assets/CalenderIcon.svg"
import ClockIcon from '..//../assets/clockIcon.svg'
import DateRangePickerCalendarProp from '../Atoms/DateRangePickerCalendarProp/DateRangePickerCalendarProp'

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
          {/* <DefaultBtns img={calendarIcon} title={"Oct 15, 2025 "}/> */}
          <DateRangePickerCalendarProp/>
          <DefaultBtns img={ClockIcon} title={"15:00"}/>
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
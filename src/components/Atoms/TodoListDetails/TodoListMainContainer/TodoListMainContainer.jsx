import React from 'react'
import "./TodoListMainContainer.css"
import DateTags from '../Tags/DateTags/DateTags'
import TodoListBtn from '../../Buttons/TodoListBtn/TodoListBtn'
import CircleBtn from '../../Buttons/CircleBtn/CircleBtn'
import playBtn from "../../../../assets/playBtn.svg"
import CloseBtn from "../../../../assets/CloseBtn.svg"
import RestartBtn from "../../../../assets/RestartBtn.svg"

const TodoListMainContainer = () => {
  return (
    <div className='TodoListSubMainContainer'>
        <div className="importantTag">

        </div>
        <div className="TodoListContext">
            <div className="TodoListContextRadio">
                <input type="radio" />
            </div>
            <div className='TodoListContextTitles'>
                <h3>Lorem ipsum dolor sit.</h3>
                <div className='TodoListContextTags'>
                    <DateTags/>
                    <DateTags/>
                    <p className='HashtagContext'>
                        <span>#</span><span>urgent</span>
                    </p>
                </div>
            </div>
        </div>
            <div className='TodolistRightContainer'>
                <TodoListBtn/>
                <CircleBtn img={playBtn} bgc={"#10B981"} />
                <CircleBtn img={RestartBtn} bgc={""}/>
                <CircleBtn img={CloseBtn} bgc={""}/>
            </div>
    </div>
  )
}

export default TodoListMainContainer
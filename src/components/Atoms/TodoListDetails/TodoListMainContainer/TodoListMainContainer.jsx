import React from 'react'
import "./TodoListMainContainer.css"
import DateTags from '../Tags/DateTags/DateTags'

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
                </div>
            </div>
        </div>
    </div>
  )
}

export default TodoListMainContainer
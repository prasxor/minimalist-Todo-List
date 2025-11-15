


import React, { useState } from 'react';
import "./AddTodo.css";
import SubmitBtn from '../Atoms/Buttons/SubmitBtn/SubmitBtn';
import AddTodoImportantBtn from '../Atoms/Buttons/AddTodoImportantBtn/AddTodoImportantBtn';
import { Calendar25 } from "../../components/ui/calendar25";
import { TimePicker } from "../../components/ui/time-picker";
import { DurationPicker } from '../ui/DurationPicker';

const AddTodo = () => {
  // Functional States
  const [taskText, setTaskText] = useState('');
  // const [taskDate, setTaskDate] = useState(new Date());
  const [taskTime, setTaskTime] = useState('');

  // UI States
  const [activeBtn, setActiveBtn] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const [submissionMessage, setSubmissionMessage] = useState(null);
  const [taskDuration, setTaskDuration] = useState({ hours: 0, minutes: 0 });
  // Inside AddTodo.jsx

// const [duration, setDuration] = useState({ hrs: 0, mins: 0 });
// const [showDurationDropdown, setShowDurationDropdown] = useState(false);


  // const [todos, setTodos] = useState([]);


  const btns = [
    { id: 1, label: "High", bg: "#F8717177", main: "#EF4444" },
    { id: 2, label: "Medium", bg: "#FBBF2477", main: "#F59E0B" },
    { id: 3, label: "Low", bg: "#6EE7B777", main: "#10B981" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!taskText.trim()) {
      setSubmissionMessage({ type: 'error', text: 'Task description cannot be empty.' });
      return;
    }

    const priorityLabel = btns.find(b => b.id === activeBtn)?.label || 'None';

    const taskObject = {
      id: Date.now(),
      task: taskText.trim(),
      priority: priorityLabel,
      // tags: selectedTags,
      time: taskTime,
      duration: taskDuration,
      isCompleted: false,
    };

    try {
      const existingTodos = JSON.parse(localStorage.getItem("todos")) || [];
      const updatedTodos = [...existingTodos, taskObject];

      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      // setTodos(updatedTodos); 
      window.dispatchEvent(new Event("todosUpdated"));
    } catch (error) {
      console.error("Failed to save todos to localStorage:", error);
    }

    setSubmissionMessage({ type: 'success', text: 'Task added successfully!' });
    setTaskText('');
    setActiveBtn(null);
    setSelectedTags([]);
  };



  return (
    <div className="AddTodoMainContainer">
      <form onSubmit={handleSubmit} className='AddTodoMainContainer1'>
        <div className='AddTodoFirstContainer'>
          <div className='AddTodoFirstContainerHeading'>
            <h3>QUICK ADD</h3>
          </div>
          <div className='AddTodoFirstContainerInputs'>
            <input
              type="text"
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              placeholder="What's on your mind?"
            />
          </div>
        </div>

        <div className='AddTodoSecondTags'>
          <div className="TagsBtns">
            {/* Calendar */}
            {/*   <div className="inline-flex items-center">
             <Calendar25
                date={taskDate}
                onDateChange={(newDate) => {
                  if (newDate instanceof Date && !isNaN(newDate)) setTaskDate(newDate);
                }}
              /> 
            </div>*/}

            {/* Time Picker */}
            <div className="inline-flex items-center">
              <TimePicker time={taskTime} onTimeChange={setTaskTime} />
            </div>

            {/* Priority Buttons */}
            {btns.map((btn) => (
              <AddTodoImportantBtn
                key={btn.id}
                important={btn.label}
                isActive={activeBtn === btn.id}
                onClick={() => setActiveBtn(btn.id)}
              />
            ))}
            <DurationPicker duration={taskDuration} onDurationChange={setTaskDuration} />
          </div>

          <div className='AddTodoSecondSubmitBtn'>
            <SubmitBtn />
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddTodo;
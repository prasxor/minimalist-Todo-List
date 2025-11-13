// import React, { useState } from 'react'
// import "./AddTodo.css"
// import DefaultBtns from '../Atoms/Buttons/DefaultBtns/DefaultBtns'
// import SubmitBtn from '../Atoms/Buttons/SubmitBtn/SubmitBtn'
// import AddTodoImportantBtn from '../Atoms/Buttons/AddTodoImportantBtn/AddTodoImportantBtn'

// import { Calendar25 } from "../../components/ui/calendar25";
// import { TimePicker } from "../../components/ui/time-picker";
// import TagPopup from '../Atoms/TagPopup/TagPopup'



// const AddTodo = () => {

//   const [activeBtn, setActiveBtn] = useState(null);

//   const btns = [
//     { id: 1, label: "High", bg: "#FF0000", main: "#F87171" },
//     { id: 2, label: "Medium", bg: "#F59E0B", main: "#FBBF24" },
//     { id: 3, label: "Low", bg: "#10B981", main: "#6EE7B7" },
//   ];

//   return (
//     <form className='AddTodoMainContainer'>
//       <div className='AddTodoFirstContainer'>
//         <div className='AddTodoFirstContainerHeading'>
//           <h3>QUICK ADD</h3>
//         </div>
//         <div className='AddTodoFirstContainerInputs'>
//           <input type="text" placeholder="What's on your mind?" />
//         </div>
//       </div>
//       <div className='AddTodoSecondTags'>
//         <div className="TagsBtns">
//           <div className="inline-flex items-center">
//             <Calendar25 />

//           </div>
//           <div className="inline-flex items-center">
//             <TimePicker className="text-white" style={{ color: "white" }} />
//           </div>
//           {/* <AddTodoImportantBtn important={"High"} bgColor={"#ff000077"} mainColor={"#FF0000"} />
//           <AddTodoImportantBtn important={"Medium"} bgColor={"#f59f0b71"} mainColor={"#F59E0B"} />
//           <AddTodoImportantBtn important={"Low"} bgColor={"#10b98173"} mainColor={"#10B981"} />*/}
//           {btns.map((btn) => ( 
//             <AddTodoImportantBtn
//               key={btn.id}
//               important={btn.label}
//               bgColor={btn.bg}
//               mainColor={btn.main}
//               isActive={activeBtn === btn.id}
//               onClick={() => setActiveBtn(btn.id)}
//             />
//           ))}
//           <DefaultBtns title={"#Tags"} />
//         </div>
//         <div className='AddTodoSecondSubmitBtn'>
//           <SubmitBtn />
//         </div>
//       </div>
//     </form>
//   )
// }

// export default AddTodo


// const tailwindStyles = `
//     .animate-fadeInUp {
//         animation: fadeInUp 0.2s ease-out;
//     }
//     @keyframes fadeInUp {
//         from {
//             opacity: 0;
//             transform: translateY(10px);
//         }
//         to {
//             opacity: 1;
//             transform: translateY(0);
//         }
//     }
// `;

// const AddTodo = () => {
//     // Functional States
//     const [taskText, setTaskText] = useState('');
//     const [taskDate, setTaskDate] = useState('Today'); // Mock for date selection
//     const [taskTime, setTaskTime] = useState('10:00 AM'); // Mock for time selection

//     // UI States
//     const [activeBtn, setActiveBtn] = useState(null); // Priority state
//     const [showTagPopup, setShowTagPopup] = useState(false);
//     const [selectedTags, setSelectedTags] = useState(['work', 'urgent']);
//     const [submissionMessage, setSubmissionMessage] = useState(null);

//     const btns = [
//         { id: 1, label: "High", bg: "#F8717177", main: "#EF4444" },
//         { id: 2, label: "Medium", bg: "#FBBF2477", main: "#F59E0B" },
//         { id: 3, label: "Low", bg: "#6EE7B777", main: "#10B981" },
//     ];

//     const toggleTagPopup = () => {
//         setShowTagPopup(prev => !prev);
//         setSubmissionMessage(null); // Clear messages when interacting
//     };

//     const handleAddTag = (tag) => {
//         setSelectedTags(prev => [...prev, tag]);
//     };

//     const handleRemoveTag = (tagToRemove) => {
//         setSelectedTags(prev => prev.filter(tag => tag !== tagToRemove));
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();

//         if (!taskText.trim()) {
//             setSubmissionMessage({ type: 'error', text: 'Task description cannot be empty.' });
//             return;
//         }

//         const priorityLabel = btns.find(b => b.id === activeBtn)?.label || 'None';

//         const taskObject = {
//             id: Date.now(),
//             task: taskText.trim(),
//             priority: priorityLabel,
//             tags: selectedTags,
//             date: taskDate,
//             time: taskTime,
//             isCompleted: false,
//         };

//         // Log the JSON object to the console as requested
//         console.log("--- New Task Object (JSON) ---");
//         console.log(JSON.stringify(taskObject, null, 2));
//         console.log("----------------------------");

//         // Display success message in the UI
//         setSubmissionMessage({ 
//             type: 'success', 
//             text: 'Task added successfully!',
//             data: taskObject
//         });

//         // Reset form for next entry
//         setTaskText('');
//         setActiveBtn(null);
//         setSelectedTags([]);
//     };

//     return (
//         <div className=" AddTodoMainContainer">
//             <style>{tailwindStyles}</style>

//             <form 
//                 onSubmit={handleSubmit} 
//                 // Matches .AddTodoMainContainer
//                 className='AddTodoMainContainer1'
//             >

//                 {/* AddTodoFirstContainer */}
//                 <div className='AddTodoFirstContainer'>
//                     {/* AddTodoFirstContainerHeading */}
//                     <div className='w-full h-[40%] flex items-start justify-center'>
//                         <h3 className='w-full text-left text-[#64748B] text-[13px] font-bold'>QUICK ADD</h3>
//                     </div>
//                     {/* AddTodoFirstContainerInputs */}
//                     <div className='w-full h-[50%] flex items-center justify-start border-b-2 border-[#334155] AddTodoFirstContainerInputs'>
//                         <input
//                             type="text"
//                             value={taskText}
//                             onChange={(e) => {
//                                 setTaskText(e.target.value);
//                                 setSubmissionMessage(null);
//                             }}
//                             placeholder="What's on your mind?"
//                             // Matches input styles
//                             className="w-full h-full border-none bg-transparent text-[20px] text-[#F8FAFC] font-medium outline-none placeholder:text-[#F8FAFC] placeholder:opacity-80"
//                         />
//                     </div>
//                 </div>

//                 {/* AddTodoSecondTags */}
//                 <div className='h-[60%] w-full flex flex-col items-start justify-center'>
//                     {/* TagsBtns (h: 60%) */}
//                     <div className="TagsBtns flex items-center justify-start flex-row h-[60%] w-full gap-5 relative z-10" >

//                         {/* Date and Time (Mocks) */}
//                         <div className="inline-flex items-center">
//                             <Calendar25 date={taskDate} onDateChange={setTaskDate} />
//                         </div>
//                         <div className="inline-flex items-center">
//                             <TimePicker time={taskTime} onTimeChange={setTaskTime} />
//                         </div>

//                         {btns.map((btn) => ( 
//                             <AddTodoImportantBtn
//                                 key={btn.id}
//                                 important={btn.label}
//                                 bgColor={btn.bg}
//                                 mainColor={btn.main}
//                                 isActive={activeBtn === btn.id}
//                                 onClick={() => setActiveBtn(btn.id)}
//                             />
//                         ))}
// {/*                         
//                         <div className='relative'>
//                             <DefaultBtns
//                                 title={"#Tags"}
//                                 onClick={toggleTagPopup}
//                                 selectedTags={selectedTags} 
//                                 isActive={showTagPopup || selectedTags.length > 0}
//                             />
//                             {showTagPopup && (
//                                 <TagPopup
//                                     tags={selectedTags}
//                                     onAddTag={handleAddTag}
//                                     onRemoveTag={handleRemoveTag}
//                                     onClose={toggleTagPopup}
//                                 />
//                             )}
//                         </div> */}
//                     </div>

//                     <div className='AddTodoSecondSubmitBtn flex items-center justify-end h-[40%] w-full'>
//                         <SubmitBtn />
//                     </div>
//                 </div>
//             </form>


//         </div>
//     );
// }

// export default AddTodo;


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

const [duration, setDuration] = useState({ hrs: 0, mins: 0 });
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
      duration,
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
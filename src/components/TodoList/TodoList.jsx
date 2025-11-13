// import React from 'react'
// import "./TodoList.css"
// import DropDown from "../../assets/dropDown.svg"
// import TodoListMainContainer from '../Atoms/TodoListDetails/TodoListMainContainer/TodoListMainContainer'

// const TodoList = () => {
//   return (
//     <div className='TodoListMainContainer'>
//       <div className="upperContainer">
//         <div className="upperCotainerLeft">
//           <h2>Your Tasks</h2>
//           <div className='todoListNotification'>
//             <p>3</p>
//           </div>
//         </div>
//         <div className="upperCotainerRight">
//           <img src={DropDown} alt="" />
//         </div>
//       </div>
//       <div className="bottomContainer">
//     <TodoListMainContainer importantTagColor={"#FF0000"} id={"cbx1"}/>
//     <TodoListMainContainer importantTagColor={"#F59E0B"} id={"cbx2"}/>
//     <TodoListMainContainer importantTagColor={"#10B981"} id={"cbx3"}/>
//     {/* <TodoListMainContainer/> */}
//       </div>
      
//     </div>
    
//   )
// }

// export default TodoList


import React, { useEffect, useState } from 'react';
import "./TodoList.css";
import DropDown from "../../assets/dropDown.svg";
import TodoListMainContainer from '../Atoms/TodoListDetails/TodoListMainContainer/TodoListMainContainer';
import { HiDotsVertical } from "react-icons/hi";

const TodoList = () => {
const [todos, setTodos] = useState([]);

// Load todos from localStorage on mount
useEffect(() => {
  const loadTodos = () => {
    const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(storedTodos);
  };

  loadTodos(); // initial load

  // Listen for the custom update event from AddTodo
  window.addEventListener("todosUpdated", loadTodos);

  // Optional: Also react to storage changes from other tabs
  window.addEventListener("storage", loadTodos);

  // Cleanup listeners on unmount
  return () => {
    window.removeEventListener("todosUpdated", loadTodos);
    window.removeEventListener("storage", loadTodos);
  };
}, []);


  return (
    <div className='TodoListMainContainer' style={{ overflowY: "auto", maxHeight: "400px" }}>
      <div className="upperContainer">
        <div className="upperCotainerLeft">
          <h2>Your Tasks</h2>
          <div className='todoListNotification'>
            <p>{todos.length}</p>
          </div>
        </div>
        <div className="upperCotainerRight">
          {/* <img src={DropDown} alt="Dropdown" /> */}
          <HiDotsVertical />
        </div>
      </div>

      <div className="bottomContainer">
        {todos.length > 0 ? (
          todos.map((todo) => {
            // Set tag color dynamically based on priority
            let color = "#475569"; // default
            if (todo.priority === "High") color = "#EF4444";
            else if (todo.priority === "Medium") color = "#F59E0B";
            else if (todo.priority === "Low") color = "#10B981";

            return (
              <TodoListMainContainer
                key={todo.id}
                importantTagColor={color}
                id={`cbx-${todo.id}`}
                title={todo.task}
                date={todo.date}
                time={todo.time}
                tags={todo.tags}
              />
            );
          })
        ) : (
          <p style={{ color: "#94A3B8", textAlign: "center", marginTop: "20px" }}>
            No tasks added yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default TodoList;
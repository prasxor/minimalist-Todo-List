
// import React, { useEffect, useState } from 'react';
// import "./TodoList.css";
// import DropDown from "../../assets/dropDown.svg";
// import TodoListMainContainer from '../Atoms/TodoListDetails/TodoListMainContainer/TodoListMainContainer';
// import { HiDotsVertical } from "react-icons/hi";

// const TodoList = () => {
// const [todos, setTodos] = useState([]);

// // Load todos from localStorage on mount
// useEffect(() => {
//   const loadTodos = () => {
//     const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
//     setTodos(storedTodos);
//   };

//   loadTodos(); // initial load

//   // Listen for the custom update event from AddTodo
//   window.addEventListener("todosUpdated", loadTodos);

//   // Optional: Also react to storage changes from other tabs
//   window.addEventListener("storage", loadTodos);

//   // Cleanup listeners on unmount
//   return () => {
//     window.removeEventListener("todosUpdated", loadTodos);
//     window.removeEventListener("storage", loadTodos);
//   };
// }, []);


//   return (
//     <div className='TodoListMainContainer' style={{ overflowY: "auto", maxHeight: "400px" }}>
//       <div className="upperContainer">
//         <div className="upperCotainerLeft">
//           <h2>Your Tasks</h2>
//           <div className='todoListNotification'>
//             <p>{todos.length}</p>
//           </div>
//         </div>
//         <div className="upperCotainerRight">
//           {/* <img src={DropDown} alt="Dropdown" /> */}
//           <HiDotsVertical />
//         </div>
//       </div>

//       <div className="bottomContainer">
//         {todos.length > 0 ? (
//           todos.map((todo) => {
//             // Set tag color dynamically based on priority
//             let color = "#475569"; // default
//             if (todo.priority === "High") color = "#EF4444";
//             else if (todo.priority === "Medium") color = "#F59E0B";
//             else if (todo.priority === "Low") color = "#10B981";

//             return (
//               <TodoListMainContainer
//                 key={todo.id}
//                 importantTagColor={color}
//                 id={`cbx-${todo.id}`}
//                 title={todo.task}
//                 date={todo.date}
//                 time={todo.time}
//                 tags={todo.tags}
//               />
//             );
//           })
//         ) : (
//           <p style={{ color: "#94A3B8", textAlign: "center", marginTop: "20px" }}>
//             No tasks added yet.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TodoList;

import React, { useEffect, useState } from 'react';
import "./TodoList.css";
import { HiDotsVertical } from "react-icons/hi";
import TodoListMainContainer from '../Atoms/TodoListDetails/TodoListMainContainer/TodoListMainContainer';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [sortType, setSortType] = useState("default");
  const [menuOpen, setMenuOpen] = useState(false);


  useEffect(() => {
    const loadTodos = () => {
      const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
      setTodos(storedTodos);
    };

    loadTodos(); 

    window.addEventListener("todosUpdated", loadTodos);
    window.addEventListener("storage", loadTodos);

    return () => {
      window.removeEventListener("todosUpdated", loadTodos);
      window.removeEventListener("storage", loadTodos);
    };
  }, []);


  const getSortedTodos = () => {
    const sorted = [...todos];

    if (sortType === "priority") {
      const priorityOrder = { High: 1, Medium: 2, Low: 3 };
      sorted.sort((a, b) => (priorityOrder[a.priority] || 4) - (priorityOrder[b.priority] || 4));
    }

    else if (sortType === "time") {
      sorted.sort((a, b) => {
        const timeA = a.time ? convertTo24Hour(a.time) : "23:59";
        const timeB = b.time ? convertTo24Hour(b.time) : "23:59";
        return timeA.localeCompare(timeB);
      });
    }

    return sorted;
  };

  function convertTo24Hour(time) {
    if (!time) return "23:59";
    const [t, modifier] = time.split(" ");
    let [hours, minutes] = t.split(":").map(Number);
    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
  }

  const sortedTodos = getSortedTodos();

  return (
    <div className='TodoListMainContainer' style={{ overflowY: "auto", maxHeight: "400px" }}>
      <div className="upperContainer">
        <div className="upperCotainerLeft">
          <h2>Your Tasks</h2>
          <div className='todoListNotification'>
            <p>{todos.length}</p>
          </div>
        </div>

        <div className="upperCotainerRight" onClick={() => setMenuOpen(!menuOpen)} style={{ position: "relative" }}>
          <HiDotsVertical
            style={{ cursor: "pointer" }}

          />

          {menuOpen && (
            <div
              className="sortMenu"
              style={{
                position: "absolute",
                top: "24px",
                right: 0,
                background: "#1E293B",
                border: "1px solid #334155",
                borderRadius: "8px",
                padding: "8px",
                color: "#F8FAFC",
                zIndex: 1000,
                width: "160px",
              }}
            >
              <p
                className="sortOption"
                style={{ padding: "6px 10px", cursor: "pointer" }}
                onClick={() => {
                  setSortType("priority");
                  setMenuOpen(false);
                }}
              >
                Sort by Priority
              </p>
              <p
                className="sortOption"
                style={{ padding: "6px 10px", cursor: "pointer" }}
                onClick={() => {
                  setSortType("time");
                  setMenuOpen(false);
                }}
              >
                Sort by Time
              </p>
              <p
                className="sortOption"
                style={{ padding: "6px 10px", cursor: "pointer" }}
                onClick={() => {
                  setSortType("default");
                  setMenuOpen(false);
                }}
              >
                Default Order
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bottomContainer">
        {sortedTodos.length > 0 ? (
          sortedTodos.map((todo) => {
            let color = "#475569";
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
                duration={todo.duration}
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



import React, { useEffect, useState } from 'react';
import "./TodoList.css";
import { HiDotsVertical } from "react-icons/hi";
import TodoListMainContainer from '../Atoms/TodoListDetails/TodoListMainContainer/TodoListMainContainer';
import { playNotificationSound } from "../../lib/utils";
import StopWatchIcon from "../../assets/stopwatchIcon.svg";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [sortType, setSortType] = useState("default");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);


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


  // Check for task notifications every minute
  useEffect(() => {
    const checkTaskTimes = () => {
      const now = new Date();
      const currentHour = String(now.getHours()).padStart(2, "0");
      const currentMinute = String(now.getMinutes()).padStart(2, "0");
      const currentTime24 = `${currentHour}:${currentMinute}`;

      todos.forEach((todo) => {
        if (todo.time && !todo.completed) {
          const todoTime24 = convertTo24Hour(todo.time);

          // Check if current time matches task time
          if (todoTime24 === currentTime24) {
            // Check if we've already shown this notification
            const notificationKey = `${todo.id}-${todo.time}`;
            if (!notifications.some((n) => n.key === notificationKey)) {
              // Create new notification
              const newNotification = {
                key: notificationKey,
                id: todo.id,
                title: todo.task,
                time: todo.time,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              };

              // include description (if available) or scheduled time
              newNotification.description = todo.description || `Scheduled at ${todo.time || ''}`;
              setNotifications((prev) => [...prev, newNotification]);

              // play shared notification sound
              try { playNotificationSound(); } catch { /* ignore */ }

              // Auto-dismiss notification after 5 seconds
              setTimeout(() => {
                setNotifications((prev) => prev.filter((n) => n.key !== notificationKey));
              }, 10000);
            }
          }
        }
      });
    };

    // Check every 30 seconds for task times
    const interval = setInterval(checkTaskTimes, 60000);
    return () => clearInterval(interval);
  }, [todos, notifications]);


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

    // Default: show newest todos on top (by id timestamp descending)
    if (sortType === "default") {
      sorted.sort((a, b) => (b.id || 0) - (a.id || 0));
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

  const handleDeleteTodo = (todoId) => {
    const updatedTodos = todos.filter((todo) => todo.id !== todoId);
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    window.dispatchEvent(new Event("todosUpdated"));
  };

  const handleRestartTodo = (todoId) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === todoId ? { ...todo, completed: false } : todo
    );
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    window.dispatchEvent(new Event("todosUpdated"));
  };

  const handlePlayTodo = (id, duration) => {
    window.dispatchEvent(
      new CustomEvent("startStopwatch", {
        detail: { id, duration },
      })
    );
  };

  const handleCompleteTodo = (todoId, isCompleted) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === todoId ? { ...todo, completed: isCompleted } : todo
    );
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    window.dispatchEvent(new Event("todosUpdated"));
  };

  return (
    <div className='TodoListMainContainer' style={{ overflowY: "auto", maxHeight: "400px" }}>
      {/* iOS-style Notification Display */}
      {notifications.length > 0 && (
        <div className="todo-notifications-container">
          {notifications.map((notification) => (
            <div key={notification.key} className="macos-notification">
              <div className="notification-left">
                <img src={StopWatchIcon} alt="app" className="notification-app-icon" />
                </div>
              <div className="notification-content">
                <div className="notification-title">{notification.title}</div>
                <div className="notification-message">{notification.description}</div>
              </div>
              <button
                className="notification-close"
                onClick={() => {
                  setNotifications((prev) => prev.filter((n) => n.key !== notification.key));
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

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
                  id={todo.id}
                  title={todo.task}
                  date={todo.date}
                  time={todo.time}
                  tags={todo.tags}
                  duration={todo.duration}
                  onPlay={handlePlayTodo}
                  onRestart={() => handleRestartTodo(todo.id)}
                  onDelete={() => handleDeleteTodo(todo.id)}
                  onComplete={(isCompleted) => handleCompleteTodo(todo.id, isCompleted)}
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

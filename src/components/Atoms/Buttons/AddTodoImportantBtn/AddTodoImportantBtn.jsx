import React from "react";
import "./AddTodoImportantBtn.css";

const AddTodoImportantBtn = ({important,bgColor,mainColor}) => {
  return (
    <button className="AddTodoImportantBtn" style={{backgroundColor: bgColor}}>
      <div className="smallCircleIndication" style={{backgroundColor : mainColor}}></div>
      <p>{important}</p>
    </button>
  );
};

export default AddTodoImportantBtn;

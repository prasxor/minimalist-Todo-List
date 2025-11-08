
import "./AddTodoImportantBtn.css";

const AddTodoImportantBtn = ({important,bgColor,mainColor,onClick, isActive}) => {


  return (
    <button onClick={onClick} className={`AddTodoImportantBtn  ${isActive ? "active" : ""}`} style={{backgroundColor: bgColor}}>
      <div className="smallCircleIndication"  style={{
        backgroundColor: isActive ? mainColor : bgColor,
        border: isActive ? "2px solid #fff" : "none",
        color: isActive ? "#fff" : "#E2E8F0",
      }}></div>
      <p>{important}</p>
    </button>
  );
};

export default AddTodoImportantBtn;

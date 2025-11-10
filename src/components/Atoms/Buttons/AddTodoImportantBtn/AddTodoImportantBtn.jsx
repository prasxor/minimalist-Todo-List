

// import "./AddTodoImportantBtn.css";

// const AddTodoImportantBtn = ({ important, bgColor, mainColor, onClick, isActive }) => {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className={`AddTodoImportantBtn ${isActive ? "active" : ""}`}
//       style={{ backgroundColor: bgColor }}
//     >
//       <div
//         className="smallCircleIndication"
//         style={{
//           backgroundColor: isActive ? mainColor : bgColor,
//           border: isActive ? "2px solid #fff" : "none",
//           color: isActive ? "#fff" : "#E2E8F0",
//         }}
//       ></div>
//       <p>{important}</p>
//     </button>
//   );
// };

// export default AddTodoImportantBtn;


import "./AddTodoImportantBtn.css";

const AddTodoImportantBtn = ({ important, onClick, isActive }) => {
  const activeStyles = {
    High: {
      bg: "rgba(239, 68, 68, 0.25)", // soft red tint
      color: "#EF4444",
      dot: "#EF4444",
    },
    Medium: {
      bg: "rgba(245, 158, 11, 0.25)", // soft amber tint
      color: "#F59E0B",
      dot: "#F59E0B",
    },
    Low: {
      bg: "rgba(16, 185, 129, 0.25)", // soft green tint
      color: "#10B981",
      dot: "#10B981",
    },
  };

  const defaultStyle = {
    bg: "#1E293B",
    color: "#94A3B8",
    dot: "#475569",
  };

  const style = isActive ? activeStyles[important] : defaultStyle;

  return (
    <button
      type="button"
      onClick={onClick}
      className="AddTodoImportantBtn"
      style={{
        backgroundColor: style.bg,
        color: style.color,
        border: `1px solid ${style.color}`,
        transition: "all 0.25s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 20px",
        height: "50px",
        borderRadius: "12px",
        gap: "10px",
        cursor: "pointer",
      }}
    >
      <div
        className="smallCircleIndication"
        style={{
          backgroundColor: style.dot,
          height: "10px",
          width: "10px",
          borderRadius: "50%",
        }}
      ></div>
      <p style={{ fontWeight: 600 }}>{important}</p>
    </button>
  );
};

export default AddTodoImportantBtn;
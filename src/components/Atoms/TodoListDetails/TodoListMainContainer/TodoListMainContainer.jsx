// import React from 'react'
// import "./TodoListMainContainer.css"
// import DateTags from '../Tags/DateTags/DateTags'
// import TodoListBtn from '../../Buttons/TodoListBtn/TodoListBtn'
// import CircleBtn from '../../Buttons/CircleBtn/CircleBtn'
// import playBtn from "../../../../assets/playBtn.svg"
// import CloseBtn from "../../../../assets/CloseBtn.svg"
// import RestartBtn from "../../../../assets/RestartBtn.svg"

// const TodoListMainContainer = () => {
//     return (
//         <div className='TodoListSubMainContainer'>
//             <div className="importantTag">

//             </div>
//             <div className="TodoListContext">
//                 <div class="TodoListContextRadio">
//                     <input type="radio" class="radio" id="radio-4" name="group" />
//                     <label for="radio-4"></label>
//                 </div>
//                 <div className='TodoListContextTitles'>
//                     <h3>Lorem ipsum dolor sit.</h3>
//                     <div className='TodoListContextTags'>
//                         <DateTags />
//                         <DateTags />
//                         <p className='HashtagContext'>
//                             <span>#</span><span>urgent</span>
//                         </p>
//                     </div>
//                 </div>
//             </div>
//             <div className='TodolistRightContainer'>
//                 <TodoListBtn />
//                 <CircleBtn img={playBtn} bgc={"#0F3F40"} />
//                 <CircleBtn img={RestartBtn} bgc={"#242E4C"} />
//                 <CircleBtn img={CloseBtn} bgc={"#4B1120"} />
//             </div>
//         </div>
//     )
// }

// export default TodoListMainContainer



// import React from "react";
// import "./TodoListMainContainer.css";
// import DateTags from "../Tags/DateTags/DateTags";
// import TodoListBtn from "../../Buttons/TodoListBtn/TodoListBtn";
// import CircleBtn from "../../Buttons/CircleBtn/CircleBtn";
// import playBtn from "../../../../assets/playBtn.svg";
// import CloseBtn from "../../../../assets/CloseBtn.svg";
// import RestartBtn from "../../../../assets/RestartBtn.svg";
// import CheckBox from "../../CheckBox/CheckBox";

// const TodoListMainContainer = ({importantTagColor, id}) => {
//   return (
//     <div className="TodoListSubMainContainer">
//       <div className="importantTag" style={{backgroundColor: importantTagColor}}></div>

//       <div className="TodoListContext">
//         <div className="TodoListContextRadio">
//        <CheckBox id={id} />
//         </div>
//         <div className="TodoListContextTitles">
//           <h3>Lorem ipsum dolor sit.</h3>
//           <div className="TodoListContextTags">
//             <DateTags data={'15 Oct'}/>
//             <DateTags data={'12:00 PM'}/>
//             {/* <p className="HashtagContext">
//               <span>#</span>
//               <span>urgent</span>
//             </p> */}
//           </div>
//         </div>
//       </div>

//       <div className="TodolistRightContainer">
//         {/* <TodoListBtn /> */}
//         <CircleBtn img={playBtn} bgc={"#0F3F40"} />
//         <CircleBtn img={RestartBtn} bgc={"#242E4C"} />
//         <CircleBtn img={CloseBtn} bgc={"#4B1120"} />
//       </div>
//     </div>
//   );
// };

// export default TodoListMainContainer;


import React from "react";
import "./TodoListMainContainer.css";
import DateTags from "../Tags/DateTags/DateTags";
import CircleBtn from "../../Buttons/CircleBtn/CircleBtn";
import playBtn from "../../../../assets/playBtn.svg";
import CloseBtn from "../../../../assets/CloseBtn.svg";
import RestartBtn from "../../../../assets/RestartBtn.svg";
import CheckBox from "../../CheckBox/CheckBox";

const TodoListMainContainer = ({ importantTagColor, id, title, date, time, tags = [] }) => {
  return (
    <div className="TodoListSubMainContainer">
      <div className="importantTag" style={{ backgroundColor: importantTagColor }}></div>

      <div className="TodoListContext">
        <div className="TodoListContextRadio">
          <CheckBox id={id} />
        </div>

        <div className="TodoListContextTitles">
          <h3>{title}</h3>
          <div className="TodoListContextTags">
            <DateTags data={date} />
            <DateTags data={time} />
            {/* {tags.map((tag, index) => (
              <p className="HashtagContext" key={index}>
                <span>#</span><span>{tag}</span>
              </p>
            ))} */}
          </div>
        </div>
      </div>

      <div className="TodolistRightContainer">
        <CircleBtn img={playBtn} bgc={"#0F3F40"} />
        <CircleBtn img={RestartBtn} bgc={"#242E4C"} />
        <CircleBtn img={CloseBtn} bgc={"#4B1120"} />
      </div>
    </div>
  );
};

export default TodoListMainContainer;
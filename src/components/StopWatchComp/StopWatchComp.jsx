import React from 'react'
import "./StopWatchComp.css"
import Pause from "../../assets/pause.svg"
import stopwatchPlus from "../../assets/stopwatchPlus.svg"
import FullScreen from "../../assets/Fullscren.svg"
import closeIcon from "../../assets/closeIcon.svg"
import StopWatchBtn from '../Atoms/StopWatchBtns/StopWatchBtn'
import StopWatchTimer from '../StopWatchTimer/StopWatchTimer'


const StopWatchComp = () => {
    return (
        <div className='stopWatchCompMainContainer'><div className="StopWatchTopContainer">
            <StopWatchTimer />
        </div>
            <div className="StopWatchmiddleContainer">
                <StopWatchBtn img={closeIcon} color={'darkred'} />
                <StopWatchBtn img={Pause} color={'purple'} />
            </div>
            <div className="StopWatchbottomContainer">
                <img src={stopwatchPlus} alt="" />
                <img src={FullScreen} alt="" />
            </div></div>
    )
}

export default StopWatchComp
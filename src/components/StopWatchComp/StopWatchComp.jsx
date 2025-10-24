import React from 'react'
import "./StopWatchComp.css"
import DefaultBtns from '../Atoms/Buttons/DefaultBtns/DefaultBtns'
import SubmitBtn from '../Atoms/Buttons/SubmitBtn/SubmitBtn'

const StopWatchComp = () => {
    return (
        <div className='stopWatchCompMainContainer'><div className="StopWatchTopContainer">
            top content
        </div>
            <div className="StopWatchmiddleContainer">
                <DefaultBtns />
                <DefaultBtns />
            </div>
            <div className="StopWatchbottomContainer">
                <SubmitBtn />
                <SubmitBtn />
            </div></div>
    )
}

export default StopWatchComp
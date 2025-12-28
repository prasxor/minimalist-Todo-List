import React from 'react'
import "./DesktopNavbar.css"
import ThemeToggleIcon from "../../assets/LightToggleIcon.svg"
import DigitalClock from '../Atoms/DigitalClock/DigitalClock'
import LiveDatePreview from '../Atoms/DayMonthComp/LiveDatePreview'
import mainLogo from "../../assets/todomintLogo.png"

const DesktopNavbar = () => {
  return (
    <nav className='DesktopNavbarMainContainer'>
      <div className="DesktopNavbarSubContainer1">
        {/* <h1>TodoMint</h1> */}
       <img src={mainLogo} alt="" className='mainlogoImg'/>
      </div>
      <div className="DesktopNavbarSubContainer2">
        <div className="DesktopNavbarSubContainer2Comp">
          <DigitalClock />
        </div>
        {/* <div className="DesktopNavbarSubContainer2Comp">
          <LiveDatePreview />
        </div> */}
      </div>
      <div className="DesktopNavbarSubContainer3">
        {/* <img src={ThemeToggleIcon} alt="" /> */}
        <div className="DesktopNavbarSubContainer2Comp">
          <LiveDatePreview />
        </div>
      </div>
    </nav>
  )
}

export default DesktopNavbar
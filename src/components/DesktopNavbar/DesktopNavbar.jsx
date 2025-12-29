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

        <img src={mainLogo} alt="image" className='mainlogoImg' fetchPriority="high" />
      </div>
      <div className="DesktopNavbarSubContainer2">
        <div className="DesktopNavbarSubContainer2Comp">
          <DigitalClock />
        </div>

      </div>
      <div className="DesktopNavbarSubContainer3">

        <div className="DesktopNavbarSubContainer2Comp">
          <LiveDatePreview />
        </div>
      </div>
    </nav>
  )
}

export default DesktopNavbar
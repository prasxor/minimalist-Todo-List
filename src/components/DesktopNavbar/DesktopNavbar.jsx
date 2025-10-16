import React from 'react'
import "./DesktopNavbar.css"
import ThemeToggleIcon from "../../assets/LightToggleIcon.svg"

const DesktopNavbar = () => {
  return (
    <div className='DesktopNavbarMainContainer'>
        <div className="DesktopNavbarSubContainer1">
            <h1>Smart ToDo+</h1>
        </div>
        <div className="DesktopNavbarSubContainer2">
            
        </div>
        <div className="DesktopNavbarSubContainer3">
            <img src={ThemeToggleIcon} alt="" />
        </div>
    </div>
  )
}

export default DesktopNavbar
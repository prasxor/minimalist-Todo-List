import React from 'react'
import "./StopWatchTimer.css"
import { CircularProgress, CircularProgressLabel } from '../Atoms/CircularProgress'


const StopWatchTimer = () => {
  return (

    <CircularProgress value={4} color='#4ade80' borderRadius='52px' size='150px' trackColor="rgba(0,0,0,0.1)">
      <CircularProgressLabel className='stopwatchtitlenumber' style={{ fontSize: '20px', fontWeight: 600, fontFamily: 'inter' }}>
        01:30:00
      </CircularProgressLabel>
    </CircularProgress>
  )
}

export default StopWatchTimer
import React from 'react'
import "./StopWatchTimer.css"
import { CircularProgress, CircularProgressLabel } from '@chakra-ui/react'


const StopWatchTimer = () => {
  return (

    <CircularProgress value={4} color='green.400' borderRadius='52px' size='150px'>
      <CircularProgressLabel fontSize='20px' fontWeight={600} fontFamily={'inter'} className='stopwatchtitlenumber'>
        01:30:00
      </CircularProgressLabel>
    </CircularProgress>
  )
}

export default StopWatchTimer
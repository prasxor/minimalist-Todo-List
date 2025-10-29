import React from 'react'
import "./StopWatchTimer.css"
import { CircularProgress, CircularProgressLabel } from '@chakra-ui/react'


const StopWatchTimer = () => {
  return (

    <CircularProgress value={40} color='green.400' size='150px'>
  <CircularProgressLabel size='25px' className='stopwatchtitlenumber'>30:00</CircularProgressLabel>
</CircularProgress>
  )
}

export default StopWatchTimer
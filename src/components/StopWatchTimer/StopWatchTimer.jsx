import React from 'react'
import "./StopWatchTimer.css"
import { CircularProgress, CircularProgressLabel } from '@chakra-ui/react'


const StopWatchTimer = () => {
  return (

    <CircularProgress value={40} color='green.400' size='150px'>
  <CircularProgressLabel>01:34:32</CircularProgressLabel>
</CircularProgress>
  )
}

export default StopWatchTimer
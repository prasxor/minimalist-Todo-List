import React from 'react'
import "./DateTags.css"

const DateTags = ({data}) => {
    return (
        <div className='DateTagsContainer'>
            <p>{data}</p>
        </div>
    )
}

export default DateTags
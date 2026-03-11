import React from 'react'

const Section = ({ children }) => {
    return (
        <div className='section h-[600px] lg:h-[700px]'>
            <div className='flex flex-col '>
                {children}
            </div>
        </div>
    )
}

export default Section

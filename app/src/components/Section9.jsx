import React from 'react'

const Section9 = ({ children, nameme }) => {
    return (
        <div className='lg:w-300 w-[90%] mt-25 m-auto'> 
            <p className='lg:text-[36px] text-[24px] lg:text-start text-center font-[700] text-[#1178B2]'>{nameme}</p>
            <div className='flex flex-wrap md:gap-5  lg:gap-5  mt-10 '>
                {children}
            </div>
        </div>
    )
}

export default Section9

import React from 'react'

const Section1 = ({ name, children }) => {
    return (
        <div className='lg:w-300 w-[90%] m-auto mt-20'>
            <p className='lg:text-[36px] md:text-[32px] text-[#1178B2] font-[700] text-[24px] text-center lg:text-start'>{name}</p>
            <div className='lg:mt-20 mt-10'>

                {children}
            </div>
        </div>
    )
}

export default Section1

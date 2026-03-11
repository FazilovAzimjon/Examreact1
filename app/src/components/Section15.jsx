import React from 'react'

const Section15 = ({ name, children }) => {
    return (
        <div className='lg:w-300 w-[90%] mt-25 m-auto'>
            <p className='lg:text-[36px] text-[24px] lg:text-start text-center font-[700] text-[#1178B2]'>{name}</p>
            <div className='flex lg:w-full   flex-wrap md:w-[600px] md:m-auto md:mt-10 items-center justify-between mt-10 gap-5'>
                {children}
            </div>
        </div>
    )
}

export default Section15

import React from 'react'

const Section7 = ({ text, name, children }) => {
    return (
        <div className='lg:w-300 w-[90%] m-auto mt-20'>
            <p className='text-[#1178B2] md:text-[32px] md:w-full text-[24px] w-[201px] m-auto text-center lg:text-start lg:w-full  lg:text-[36px] font-[700]'>{name}</p>
            <p className='lg:text-[20px] text-center md:text-[16px] m-auto lg:m-0 md:w-[631px] lg:text-start text-[14px] w-[346px] font-[300] lg:w-[1000px] mt-5'>{text}</p>
            <div className='flex lg:flex-row gap-5 md:flex-row lg:gap-0 flex-col items-center justify-between mt-10'>
                {children}
            </div>
        </div>
    )
}

export default Section7

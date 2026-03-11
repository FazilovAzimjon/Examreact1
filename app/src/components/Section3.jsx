import React from 'react'

const Section3 = ({ nameme, children }) => {
    return (
        <div className='lg:w-300 w-[90%] mt-25 m-auto'>
            <p className='lg:text-[36px] text-[24px] lg:text-start text-center font-[700] text-[#1178B2]'>{nameme}</p>
            <div className='flex flex-wrap gap-5 lg:gap-0 justify-between  mt-10 '>

                {children}
            </div>
        </div>
    )
}

export default Section3

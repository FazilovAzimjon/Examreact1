import React from 'react'

const Section14 = ({ name, children }) => {
    return (
        <div className='lg:w-300 w-[90%] mt-25 m-auto'>
            <p className='lg:text-[36px] text-[24px] lg:text-start text-center font-[700] text-[#1178B2]'>{name}</p>
            <div className='flex justify-between md:overflow-auto overflow-auto gap-10 md:gap-15'>
                {children}
            </div>
        </div>
    )
}

export default Section14

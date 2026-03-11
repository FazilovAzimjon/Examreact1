import React from 'react'

const Section17 = ({ name, children }) => {
    return (
        <div className='lg:w-300 w-[90%] mt-25 m-auto'>
            <p className='lg:text-[36px] text-[24px] lg:text-start text-center font-[700] text-[#1178B2]'>{name}</p>
            <div className='flex justify-between mt-10 lg:flex-row flex-col gap-5 md:flex-row'>
                {children}
            </div>
        </div>
    )
}

export default Section17

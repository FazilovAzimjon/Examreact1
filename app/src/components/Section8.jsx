import React from 'react'

const Section8 = ({ name, text, button, children }) => {
    return (
        <div className='section8 h-[750px] lg:h-[500px] flex items-center mt-25'>
            <div className='lg:w-300 w-[90%] lg:flex-row flex-col m-auto flex items-center justify-between'>
                <div className='flex flex-col items-start gap-5'>
                    <p className='lg:text-[40px] md:text-[32px] md:w-[506px] text-[24px] w-[324px] font-[700] text-center m-auto lg:m-0 lg:text-start text-[white] lg:w-[556px]'>{name}</p>
                    <p className='lg:text-[18px] md:text-[18px] md:w-[455px] text-[14px] w-[331px] font-[400] text-[white] m-auto text-center lg:text-start lg:m-0 lg:w-[450px]'>{text}</p>
                    <button className='bg-[#07AF91] lg:m-0 md:px-15 md:w-fit m-auto px-5 lg:px-10 py-5 rounded-[10px] font-[600] w-full text-[14px] lg:text-[18px] text-[white]'>{button}</button>
                </div>
                <div className='grid lg:m-0 mt-10 grid-rows-3 grid-cols-2 gap-3 md:gap-5 lg:gap-5'>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default Section8

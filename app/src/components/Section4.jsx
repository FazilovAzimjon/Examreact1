import React from 'react'

const Section4 = ({ name, text, button }) => {
    return (
        <div className='class mt-25 h-[600px] lg:h-[500px] pt-30'>
            <div className='text-[white] items-center flex flex-col gap-5 w-[90%] lg:w-330 m-auto'>
                <p className='lg:text-[40px] md:text-[36px] md:w-[600px] text-[24px] font-[700] rounded-[10px] lg:rounded-[0px] bg-[#07AF91] text-center p-1 w-[254px] lg:w-[1000px]'>{name}</p>
                <p className='lg:text-[20px] md:text-[16px] md:w-[451px] text-[14px] w-[283px] lg:w-full  text-center font-[500]'>{text}</p>
                <button className='bg-gradient-to-l w-fit from-[#016CA8]  mt-5 px-15 py-4 lg:px-7 lg:py-5 rounded-[10px] text-[20px] font-[600] md:mt-5   text-[white] to-[#61B5E4]'>{button}</button>
            </div>
        </div>
    )
}

export default Section4

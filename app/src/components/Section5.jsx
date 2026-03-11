import React from 'react'

const Section5 = ({ name, text, text1, text2, text3 }) => {
    return (
        <div className='lg:w-300 w-[90%] m-auto mt-20'>
            <p className='lg:text-[36px] text-[24px] lg:text-start text-center font-[700] text-[#1178B2]'>{name}</p>
            <div className='flex  mt-10 rounded-[10px]  lg:flex-row bg-[#F5F5F5] justify-between items-center h-[70px]'>
                <p className='lg:text-[20px] text-[10px] font-[400] md:text-[14px] text-[#484848] rounded-[10px] bg-[#88BBD8] h-[70px] flex items-center justify-center font-[700] text-[white] text-center  w-[25%]'>{text}</p>
                <p className='lg:text-[18px] text-[10px] font-[400] md:text-[14px] text-[#484848] border-r border-[#CFDDEB] w-[20%] md:w-[15%]  lg:w-[15%]'>{text1}</p>
                <p className='lg:text-[18px] text-[10px] font-[400] md:text-[14px] text-[#484848] border-r border-[#CFDDEB] w-[20%] md:w-[15%]  lg:w-[15%]'>{text2}</p>
                <p className='lg:text-[18px] text-[10px] font-[400] md:text-[14px] text-[#484848] border-r border-[#CFDDEB] w-[20%] md:w-[15%]  lg:w-[15%]'>{text3}</p>
            </div>
        </div>
    )
}

export default Section5

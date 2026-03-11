import React from 'react'

const Section11 = ({ name, img, text1, text }) => {
    return (
        <div className='lg:w-300 w-[90%] mt-25 m-auto'>
            <p className='lg:text-[36px] text-[24px] lg:text-start text-center font-[700] text-[#1178B2]'>{name}</p>
            <div className='flex  items-center lg:items-end lg:flex-row flex-col mt-10 justify-between'>
                <img src={img} alt={name} />
                <div className='flex flex-col gap-3 md:gap-1 lg:gap-10 '>
                    <p  className='lg:text-[20px] lg:m-0 lg:text-start md:text-[18px] md:w-[630px] text-[14px] font-[300] w-[322px] text-center m-auto lg:w-[565px]'>{text}</p>
                    <p  className='lg:text-[20px] lg:m-0 lg:text-start md:text-[18px] md:w-[630px] text-[14px] font-[300] w-[322px] text-center m-auto lg:w-[565px]'>{text1}</p>
                </div>
            </div>
        </div>
    )
}

export default Section11

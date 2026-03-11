import React from 'react'

const Section16 = ({ name, text, button }) => {
    return (
        <div className='class1 mt-25 h-[600px] lg:h-[500px] pt-50 lg:pt-30'>
            <div className='text-[white] items-center flex flex-col gap-5 w-[90%] lg:w-330 m-auto'>
                <p className='lg:text-[40px] text-[24px] md:text-[32px] md:w-[609px] font-[700] w-[317px] lg:w-[900px] text-center'>{name}</p>
                <p className='lg:text-[20px] md:text-[16px] md:w-[605px] text-[12px] font-[400] w-[309px] lg:w-[700px] text-center'>{text}</p>
                <button className='bg-gradient-to-l w-fit md:w-fit from-[#016CA8] w-full  mt-5 px-15 py-4 lg:px-15 lg:py-4 rounded-[10px] text-[20px] font-[600] md:mt-5   text-[white] to-[#61B5E4]'>{button}</button>
            </div>
        </div>
    )
}

export default Section16

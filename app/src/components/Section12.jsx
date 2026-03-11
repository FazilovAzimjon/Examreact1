import React from 'react'

const Section12 = ({ img, name, text, text1 }) => {
    return (
        <div className='lg:w-300 pt-10 lg:pt-0 w-[90%] lg:flex-row flex-col-reverse m-auto h-[700px] lg:h-[400px] pl-10 pr-10 flex items-center justify-between mt-25 shadow-2xl rounded-2xl'>
            <img src={img} alt={name} />
            <div className='flex  flex-col gap-5 lg:gap-20'>
                <p className='lg:text-[16px] lg:text-start md:text-[16px] md:w-[589px] md:text-center text-[14px] font-[400] w-[265px] lg:w-[600px]'>{name}</p>
                <div className='md:flex  md:flex-col lg:items-start items-center'>
                    <p className='text-[14px] font-[500]'>{text}</p>
                    <p className='text-[14px] font-[300]'>{text1}</p>
                </div>
            </div>
        </div>
    )
}

export default Section12

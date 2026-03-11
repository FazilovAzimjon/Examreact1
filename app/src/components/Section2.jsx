import React from 'react'

const Section2 = ({ name, about, button, img, children }) => {
    return (
        <div className='lg:w-300 w-[90%] m-auto mt-15 lg:mt-50 flex lg:flex-row flex-col items-center justify-between'>
            <img src={img} alt={name} />
            <div className='flex  flex-col gap-5'>
                <p className='lg:text-[24px] md:text-[18px] lg:m-0 mt-5 text-[#1178B2] lg:text-start text-center text-[16px] font-[600]'>{name}</p>
                <p className='lg:text-[20px] md:w-[562px] w-[309px] lg:text-start md:text-[16px] text-center lg:w-[554px] font-[300]'>{about}</p>
                <button className='bg-[#07AF91] text-[18px] font-[600] text-white md:w-fit md:m-auto md:py-5 py-4 lg:py-4 md:px-20 lg:px-15 w-full lg:w-fit rounded-[10px] lg:m-0'>{button}</button>
                {children}
            </div>
        </div>
    )
}

export default Section2

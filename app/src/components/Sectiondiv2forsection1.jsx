import React from 'react'

const Sectiondiv2forsection1 = ({ name, about, button, img }) => {
    return (
        <div className='flex lg:flex-row flex-col-reverse items-center justify-between '>
            <div className='flex  flex-col gap-5 '>
                <p className='lg:text-[24px] md:text-[18px] lg:m-0 mt-5 text-[#1178B2] lg:text-start text-center text-[16px] font-[600]'>{name}</p>
                <p className='lg:text-[20px] md:w-[562px] w-[309px] lg:text-start md:text-[16px] text-center lg:w-[554px] font-[300]'>{about}</p>
                <button className='bg-[#07AF91] py-4 text-[18px] font-[600] text-white md:w-fit md:m-auto md:py-5 lg:py-4 md:px-20 lg:px-15 w-full lg:w-fit rounded-[10px] lg:m-0'>{button}</button>
            </div>
            <img src={img} alt={name} />
        </div>
    )
}

export default Sectiondiv2forsection1

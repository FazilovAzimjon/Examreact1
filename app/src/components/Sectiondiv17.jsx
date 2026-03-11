import React from 'react'

const Sectiondiv17 = ({ img, name, text, text1 }) => {
    return (
        <div className='lg:w-[390px] md:w-[230px] w-full rounded-[10px] md:h-[300px] h-[379px] lg:h-[379px] shadow-2xl'>
            <img src={img} alt="" />
            <div className='flex flex-col gap-3 md:p-5 p-7 lg:p-7'>
                <p className='lg:text-[20px] text-[20px] text-[14px] md:w-[225px] lg:w-[292px] font-[600]'>{name}</p>
                <p className='lg:text-[16px] md:text-[12px]  md:w-[215px] lg:w-[259px] font-[400]'>{text}</p>
                <p className='text-[14px] font-[300] mt-5'>{text1}</p>
            </div>
        </div>
    )
}

export default Sectiondiv17

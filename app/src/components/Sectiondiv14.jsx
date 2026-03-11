import React from 'react'

const Sectiondiv14 = ({ img, name, text }) => {
    return (
        <div className='w-fit'>
            <img src={img} alt="" />
            <p className='text-[18px] text-center font-[600]'>{name}</p>
            <p className='lg:text-[15px] md:text-[15px] text-[12px] mt-2 text-center m-auto font-[300] w-[204px] lg:w-[195px]'>{text}</p>
        </div>
    )
}

export default Sectiondiv14

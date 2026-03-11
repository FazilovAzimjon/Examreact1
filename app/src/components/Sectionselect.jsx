import React from 'react'

const Sectionselect = ({ name, children }) => {
    return (
        <div className='lg:w-300 w-[90%] mt-15 m-auto'>
            <p className='text-[#1178B2] md:text-[32px] md:w-full text-[24px] w-[201px] m-auto text-center lg:text-start lg:w-full  lg:text-[36px] font-[700]'>{name}</p>
            <div className='flex flex-col gap-5 mt-5'>
                {children}
            </div>
        </div>
    )
}

export default Sectionselect

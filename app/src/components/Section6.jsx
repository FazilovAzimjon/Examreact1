import React from 'react'

const Section6 = ({ name, email, button, name1, address, img, box, boxabout, children }) => {
    return (
        <div className='lg:w-300 md:flex-row lg:flex-row justify-between md:items-center md:justify-between md:gap-15 flex-col w-[90%]  m-auto mt-15 flex justify-between items-center'>
            <div className='flex flex-col items-start gap-7'>
                <p className=' text-[32px] font-[700] w-[294px]'>{name}</p>
                <p className='w-[255px] text-[16px] font-[400]'>{email}</p>
                <button className='bg-gradient-to-l w-fit from-[#016CA8]   px-15 py-4 lg:px-10 lg:py-4 rounded-[10px] text-[20px] font-[600]   text-[white] to-[#61B5E4]'>{button}</button>
                <div className='flex md:m-0 mt-5 items-center gap-2 '>
                    <img src={img} alt={name1} />
                    <div>
                        <h3>{name1}</h3>
                        <p className='text-[14px] font-[400] text-[#727272]'   >{address}</p>
                    </div>
                </div>
            </div>
            <div>
                <div className='mt-10 lg:m-0 flex flex-wrap gap-10  lg:w-[700px]'>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default Section6

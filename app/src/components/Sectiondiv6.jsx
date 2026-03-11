import React from 'react'

const Sectiondiv6 = ({ box, boxabout, box1 , img }) => {
    return (
        <div className='lg:w-[289px] w-[155px] h-[150px] lg:h-[200px] shadow-xl rounded-[10px] flex flex-col items-center justify-center gap-3'>
            <div className='flex  gap-2 lg:flex-row flex-col items-center'>
                
                <p className='text-[#1178B280] text-[24px] lg:text-[48px] font-[800]'>{box}</p>
                <p className='lg:text-[24px] text-[16px] font-[800] text-[#1178B280]'>{box1}</p>
            </div>
            <p className='lg:text-[16px] text-[12px] w-[84px] lg:w-[157px] text-center font-[400] text-[#10101080]'>{boxabout}</p>
        </div>
    )
}

export default Sectiondiv6

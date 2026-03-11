import React from 'react'

const Foter = ({ img, text, text1, text2, text3, text4, text5, text6 }) => {
    return (
        <div className='footer h-[150px] mt-5 flex items-center'>
            <div className='flex items-center justify-between lg:w-300 w-[90%] m-auto text-[white]'>

                <div className='flex  gap-3 flex-col'>
                    <img src={img} />
                    <p className='text-[10px] font-[300]'>{text}</p>
                </div>
                <div className='flex md:flex lg:text-[18px] lg:font-[500] text-[14px] font-[500] lg:flex hidden gap-10'>
                    <p>{text1}</p>
                    <p>{text2}</p>
                    <p>{text3}</p>
                    <p>{text4}</p>
                </div>
                <div className='flex flex-col gap-3'>
                    <p className='lg:text-[14px] text-[10px] w-[120px] font-[400] lg:w-[212px]'>{text5}</p>
                    <p className='text-[10px] font-[400]'>{text6}</p>
                </div>

            </div>
        </div>
    )
}

export default Foter

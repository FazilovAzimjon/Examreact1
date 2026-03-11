import React from 'react'

const Sectiondiv10 = ({ img, name, text, text1, text2, text3, text4, text5, text6, text7, text8, text9, text10, text11, button }) => {
    return (
        <div className='lg:w-[385px] w-full md:w-[350px] h-[800px] shadow-2xl rounded-[10px] pt-10 pb-10'>
            <div className='flex flex-col items-center gap-3 border-b-2 border-[#E3E3E3] pb-7'>
                <img src={img} alt={name} />
                <p className='text-[20px] font-[600] text-[#1B1B1B] w-[240px] m-auto text-center'>{name}</p>
            </div>
            <div className='border-b-2 border-[#E3E3E3] pb-7 pt-5 pl-10'>

                <p className='text-[18px] font-[500]'>{text}</p>
                <div className='flex flex-col gap-2 mt-5 mb-5 text-[16px] font-[400] '>
                    <p>{text1}</p>
                    <p>{text2}</p>
                    <p>{text3}</p>
                    <p>{text4}</p>
                    <p>{text5}</p>
                </div>
            </div>
            <div className='border-b-2 border-[#E3E3E3] pb-5 pt-5 flex items-center justify-between p-10'>
                <p className='text-[18px] font-[500]'>{text6}</p>
                <p className='text-[16px] font-[400]'>{text7}</p>
            </div>
            <div className='border-b-2 border-[#E3E3E3] pb-5 pt-5 flex items-center justify-between p-10'>
                <p className='text-[18px] font-[500]'>{text8}</p>
                <p className='text-[16px] font-[400]'>{text9}</p>
            </div>
            <div className=' pb-5 pt-5 flex items-center justify-between p-10'>
                <p className='text-[18px] font-[500]'>{text10}</p>
                <p className='text-[18px] text-[#1178B2] font-[700]'>{text11}</p>
            </div>
            <div className='pl-10 pr-10'>

            <button className='bg-gradient-to-l w-full from-[#016CA8]  mt-3 w-full py-4 lg:px-7 lg:py-5 rounded-[10px] text-[20px] font-[600] md:mt-3   text-[white] to-[#61B5E4] ' >{button}</button>
            </div>
        </div>
    )
}

export default Sectiondiv10

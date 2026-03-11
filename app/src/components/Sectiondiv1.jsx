import React from 'react'

const Sectiondiv1 = ({ name, text, button }) => {
  return (
    <div className='lg:w-300 items-center m-auto mt-20 flex flex-col items-center w-[90%] lg:items-start md:mt-35 gap-3 '>
      <p className='lg:text-[43px] lg:text-start text-center text-[24px] w-[325px] font-[700] text-[white] md:w-[644px] lg:w-[659px]'>{name}</p>
      <p className='lg:text-[34px] lg:w-full lg:text-start w-[246px] text-center text-[16px] font-[400] text-[700] md:w-full text-[white]'>{text}</p>
      <button className='bg-gradient-to-l from-[#016CA8] mt-10 px-15 py-4 lg:px-7 lg:py-5 rounded-[10px] text-[20px] font-[600] md:mt-5   text-[white] to-[#61B5E4]'>{button}</button>
    </div>
  )
}

export default Sectiondiv1

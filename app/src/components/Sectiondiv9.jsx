import React from 'react'

const Sectiondiv9 = ({ namem, text, footer }) => {
  return (
    <div className='lg:w-[385px]  w-[350px] h-[350px] shadow-xl rounded-2xl flex flex-col items-center justify-center text-center gap-5'>
      <p className='text-[80px] font-[800] text-[#1178B280]'>{namem}</p>
      <p className='text-[20px] w-[153px] font-[600]'>{text}</p>
      <p className='text-[16px] w-[274px] lg:w-[281px] font-[300]'>{footer}</p>
    </div>
  )
}

export default Sectiondiv9

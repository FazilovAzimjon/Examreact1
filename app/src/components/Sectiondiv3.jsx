import React from 'react'

const Sectiondiv3 = ({namem, text, footer}) => {
  return (
    <div className='lg:w-[385px] w-[350px] h-[350px] shadow-xl rounded-2xl flex flex-col items-center justify-center text-center gap-5'>
      <h3 className='text-[80px] font-[800] text-[#1178B280]'>{namem}</h3>
      <p className='text-[20px] font-[600]'>{text}</p>
      <p className='text-[16px] w-[281px] font-[300]'>{footer}</p>
    </div>
  )
}

export default Sectiondiv3

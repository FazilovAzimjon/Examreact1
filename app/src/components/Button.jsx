import React from 'react'

const Button = ({ button }) => {
  return (
    <div className='w-300 m-auto'>
      <button className='bg-gradient-to-l w-fit from-[#016CA8]  mt-5 px-15 py-4 lg:px-7 lg:py-5 rounded-[10px] text-[20px] font-[600] md:mt-5   text-[white] to-[#61B5E4] lg:block hidden' >{button}</button>
    </div>
  )
}

export default Button

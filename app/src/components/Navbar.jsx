import React from 'react'
import image1 from "../assets/Group 929.png"
const Navbar = ({ img, name, about, contacts, neww, button }) => {
    return (
        <div className='flex items-center justify-between w-[90%] lg:w-300 m-auto mt-5'>
            <img src={img} />
            <div className='flex md:flex lg:flex hidden text-[18px] font-[500] items-center gap-10 text-[white]'>
                <p>{name}</p>
                <p>{about}</p>
                <p>{contacts}</p>
                <p>{neww}</p>
            </div>
            <div className='flex items-center gap-5'>
                <button className='bg-[#07AF91] px-5 lg:px-10 py-3 rounded-[10px] font-[500] text-[14px] lg:text-[18px] text-[white]'>{button}</button>
                <img src={image1} alt="" className='lg:hidden md:hidden block' />
            </div>
        </div>
    )
}

export default Navbar

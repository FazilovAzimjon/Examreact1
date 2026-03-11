import React from 'react'

const Sectionselcet1 = ({ name, name1, text, text1, text2, text3 }) => {
    return (
        <div>
            <select name="" id="" className='shadow-lg w-full text-[12px] lg:text-[20px] text-[#1178B2] font-[700] py-5 rounded-[10px]  p-10 '>
                <option value="" className='text-[12px]'>{name} {name1}</option>
                <option value="" className='border-b border-[#E9E9E9] text-[12px] lg:text-[16px]  font-[400] text-[#555555]'>{text}</option>
                <option value="" className='border-b border-[#E9E9E9] text-[12px] lg:text-[16px] font-[400] text-[#555555]'>{text1}</option>
                <option value="" className='border-b border-[#E9E9E9] text-[12px] lg:text-[16px] font-[400] text-[#555555]'>{text2}</option>
                <option value="" className='border-b text-[#2A79C2] text-[12px] lg:text-[16px] font-[400] '>{text3}</option>
            </select>
        
        </div>
    )
}

export default Sectionselcet1

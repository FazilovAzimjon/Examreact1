import React from 'react'

const Sectiondiv7 = ({ img, name }) => {
    return (
        <div className='lg:w-[385px] w-[350px] h-[270px] shadow-xl rounded-2xl flex flex-col items-center justify-center text-center gap-5'>
            <img src={img} alt={name} />
            <p className='text-[20px] font-[500]'>{name}</p>
        </div>
    )
}

export default Sectiondiv7

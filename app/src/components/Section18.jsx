import React from 'react'

const Section18 = ({ name, text, text1, img1, img, text2, text3, button }) => {
    return (
        <div className='class2 h-[750px] lg:h-[500px] mt-25 flex items-center'>
            <div className='lg:w-300 w-[90%] lg:flex-row flex-col items-center flex  justify-between m-auto'>
                <div>
                    <div>
                        <p className='text-[36px] font-[700] text-[white]' >{name}</p>
                        <p className='lg:text-[18px] md:w-full text-[14px] w-[237px] lg:w-full text-center m-auto lg:m-0 lg:text-start mt-3 font-[400] text-[white]'>{text}</p>
                    </div>
                    <div className='lg:mt-20 mt-10'>
                        <p className='text-[20px] lg:text-start text-center font-[600] text-[white]'>{text1}</p>
                        <div className='flex justify-center lg:justify-start items-center gap-10 mt-7'>

                            <div className='flex md:flex-row lg:flex-row flex-col items-center gap-5'>
                                <div>
                                    <img src={img} alt="" />
                                </div>
                                <p className='text-[20px] font-[400] text-[white]'>{text2}</p>
                            </div>
                            <div className='flex md:flex-row lg:flex-row flex-col items-center gap-5'>
                                <div>
                                    <img src={img1} alt="" />
                                </div>
                                <p className='text-[20px] font-[400] text-[white]'>{text3}</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='lg:w-[500px] mt-10 w-full h-[350px] p-10 shadow-2xl bg-[white] rounded-[10px]'>
                    <input type="text" placeholder='Имя' className='block w-full outline-none  pb-5 pt-5 border-b border-[#E4E4E4] p-2 rounded-md' />
                    <input type="text" placeholder='Почта' className='block w-full outline-none  pb-5 pt-5 border-b border-[#E4E4E4] p-2 rounded-md' />
                    <input type="text" placeholder='(971)' className='block w-full outline-none  pb-5 pt-5 border-b border-[#E4E4E4] p-2 rounded-md' />
                    <button className='bg-[#07AF91] md:px-15 md:w-fit md:py-5 px-5 lg:px-10 py-3 rounded-[10px] font-[500] w-full lg:w-fit  text-[14px] lg:text-[18px] text-[white] mt-7' >{button}</button>
                </div>

            </div>
        </div>
    )
}

export default Section18

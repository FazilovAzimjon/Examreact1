import React from 'react'

const Section13 = ({ img, img1, img2, img3, img4 }) => {
    return (
        <div className='lg:w-300 w-[90%] overflow-auto  m-auto flex items-center justify-between mt-25 md:overflow-auto'>
            <img src={img} />
            <img src={img1} />
            <img src={img2} />
            <img src={img3} />
            <img src={img4} />
        </div>
    )
}

export default Section13

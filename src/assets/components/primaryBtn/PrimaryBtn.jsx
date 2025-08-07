import React from 'react'

const PrimaryBtn = ({text}) => {
    return (
        <div className='group relative w-[160px] h-[60px] 3xl:w-[244px] 3xl:h-[74px] rounded-[12px] bg-secondaryColor border border-white cursor-pointer flex items-center justify-center overflow-hidden'>
            
            <p className='P1 z-1 relative text-primaryColor group-hover:text-white'>{text}</p> 

            {/* background */}
            <div className='bg-primaryColor w-0 h-full absolute left-0 top-0 group-hover:w-full   transition-[width]'></div>
        </div>
    )
}

export default PrimaryBtn
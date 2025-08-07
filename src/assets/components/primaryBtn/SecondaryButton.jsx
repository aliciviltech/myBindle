import React from 'react'

const SecondaryButton = ({ text }) => {
    return (
        < div className='group relative bg-white w-60 sm:w-[300px] xl:w-[350px] 3xl:w-[523px] px-[40px] py-[30px] rounded-[20px] shadow-simple text-primaryColor  text-center hover:text-[#fff] overflow-hidden cursor-pointer'>
            <p className='relative z-10 text-xl 3xl:text-3xl'>{text}</p>
            {/* button background */}
            <div className='bg-primaryColor w-full h-0 absolute left-0 top-0 group-hover:h-full transition-[height]'></div>
        </div>
    )
}

export default SecondaryButton
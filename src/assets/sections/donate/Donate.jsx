import React from 'react'
import PrimaryBtn from '../../components/primaryBtn/PrimaryBtn'

const Donate = () => {
  return (
    <div className='section'>

      <div className=' relative mx-auto lg:h-[45vw] lg:max-h-[750px] bg-primaryColor rounded-[20px] sm:rounded-[60px] pt-10 flex flex-col items-center gap-10 lg:block 3xl:py-20 text-white '>
        {/* text */}
        <div className="w-full lg:w-[70%] px-4 sm:px-10 3xl:px-30 flex flex-col gap-6">
          <h1 className='text-[clamp(40px,4vw,68px)] 3xl:text-[78px] 3xl:leading-[90px]'>Be the Reason Someone Smiles Today!</h1>
          <p className='text-[clamp(16px,1.5vw,24px)] 3xl:text-[24px]'>Your generosity can change lives every donation brings hope, support, and a brighter future. Give today and make a difference!</p>
          <PrimaryBtn text={'Donate Now'} />
        </div>

        {/* images */}
        <div className='lg:absolute px-6 overflow-hidden lg:w-[50%] bottom-0 right-0 3xl:right-20 flex flex-wrap gap-2 sm:gap-6 items-end'>
          <img src="/donate2.png" alt="" className=' h-fit w-[45%]' />
          <img src="/donate1.png" alt=""  className='w-[45%]' />
        </div>
      </div>

    </div>
  )
}

export default Donate
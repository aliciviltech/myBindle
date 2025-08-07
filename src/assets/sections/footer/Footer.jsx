import React from 'react'
import SocialBtn from '../../components/primaryBtn/SocialBtn'

const Footer = () => {
    return (
        <div className='px-4 sm:mt-30 3xl:mt-60 3xl:px-10'>

            <div className=' relative lg:h-[45vw] lg:max-h-[750px] bg-primaryColor rounded-t-[20px] sm:rounded-t-[60px] pt-10 flex flex-col items-center gap-10 lg:block 3xl:py-30 text-white '>
                {/* text */}
                <div className="w-full lg:w-[70%] px-4 sm:px-10 3xl:px-30 flex flex-col gap-6">
                    <h1 className='text-[clamp(40px,4vw,68px)] 3xl:text-[78px] 3xl:leading-[90px]'>Join the Fun - Download MyBindle Now!</h1>
                    <p className='text-[clamp(16px,1.5vw,24px)] 3xl:text-[24px]'>Your Social Network, Your Way
                        Download MyBindle Now and Be a Part of a Community That's Always Evolving!</p>
                        <div className='flex gap-4 flex-col lg:flex-row'>
                    <SocialBtn icon={<img src='/apple.png'/>} title={'App Store'} desc={'DOWNLOAD ON THE'} />
                    <SocialBtn icon={<img src='/google.png'/>} title={'Google Play'} desc={'GET IT ON'} />

                        </div>
                </div>

                {/* images */}
                <div className='lg:absolute px-6 overflow-hidden lg:w-[50%] bottom-0 right-0 3xl:right-20 flex flex-wrap gap-2 sm:gap-6 items-end'>
                    <img src="/donate2.png" alt="" className=' h-fit w-[45%]' />
                    <img src="/donate1.png" alt="" className='w-[45%]' />
                </div>
            </div>

        </div>
    )
}

export default Footer
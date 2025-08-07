import React from 'react'

const Functions = () => {
    return (
        <div className='section flex flex-wrap flex-col items-center gap-10
        xl:flex-row xl:items-start xl:justify-between xl:gap-0'>

            {/* left col */}
            <div className='xl:w-[48%]'>
                <img src="/functions.png" alt="" />
            </div>

            {/* right col */}
            <div className='xl:w-[48%] flex flex-col gap-8'>
                {/* Heading */}
                <h1 className='H2'>Where Every Click Sparks a Connection!</h1>
                <p className='P3 text-dimTextColor'>A small act of kindness today can create a lifetime of impact for someone in need. Give from the heart and change a life!</p>
                
                {/* cards */}
                <div className='flex flex-col gap-[21px] 3xl:w-[762px] 3xl:h-[190px] p-8 rounded-[21px] shadow-simple '>
                    <h1 className='H3'>🎥 Short Videos & Reels</h1>
                    <p className='P3 text-dimTextColor'>Share engaging, bite-sized content that keeps everyone entertained.</p>
                </div>
                <div className='flex flex-col gap-[21px] 3xl:w-[762px] 3xl:h-[190px] p-8 rounded-[21px] shadow-simple '>
                    <h1 className='H3'>🔔 Smart Notifications</h1>
                    <p className='P3 text-dimTextColor'>Stay updated on what matters without the noise.</p>
                </div>
                <div className='flex flex-col gap-[21px] 3xl:w-[762px] 3xl:h-[190px] p-8 rounded-[21px] shadow-simple '>
                    <h1 className='H3'>👥 Interest-Based Communities</h1>
                    <p className='P3 text-dimTextColor'>Join groups and discussions that match your passion.</p>
                </div>
            </div>

        </div>
    )
}

export default Functions
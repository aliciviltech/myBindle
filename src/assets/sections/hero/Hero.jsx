import React from 'react'
import PrimaryBtn from '../../components/primaryBtn/PrimaryBtn'

const Hero = () => {
    return (
        <div className='bg-primaryColor min-h-screen 3xl:min-h-[unset] 3xl:h-[1100px] text-white pb-10 3xl:pb-0  px-8 sm:px-28'>
            <div className="logo flex justify-center ">
                <img src="/logo.png" alt="" className='mt-12 w-60 3xl:w-fit' />
            </div>

            <div className='flex-col-reverse items-center flex  gap-10 justify-between mt-10
                            sm:mt-20 
                            xl:mt-10 xl:flex-row xl:items-start
                            3xl:mt-20'>
                {/* left side */}
                <div className="left xl:w-[48%] flex flex-col gap-10">
                    <h1 className='H1'>Stay Connected Stay Social Stay You!</h1>
                    <p className='P1'>A place where friendships grow, communities thrive, and moments turn into unforgettable experiences. Whether you're looking to reconnect with old friends, build new relationships, or share what matters most to you - MyBindle is your home on the internet.</p>
                    <PrimaryBtn text={'Get Started'}/>
                </div>
                {/* right side */}
                <div className="w-fit text-center relative left-4 xl:left-0 flex justify-center">
                    <p className='P1 absolute top-16 left-[-40px] sm:left-[-100px] bg-white px-4 py-2 3xl:px-12 3xl:py-8 text-black rounded-2xl shadow-2xl'> 🔥 Seamless Connection</p>
                    <img src="/hero.png" alt="" className='w-80 3xl:w-fit' />
                    <p className='P1 absolute bottom-20 right-[-10px] sm:right-[-48px] 3xl:bottom-60 bg-white px-4 py-2 3xl:px-12 3xl:py-8 text-black rounded-2xl shadow-2xl'> 🌎 Discover & Explore</p>
                </div>
            </div>
        </div>
    )
}

export default Hero
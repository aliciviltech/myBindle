import React, { useState } from 'react'
import FeedbackCard from '../../components/cards/FeedbackCard'
import SecondaryButton from '../../components/primaryBtn/SecondaryButton'


const feedbackDetails = [
    {
        id: 1,
        name: 'Emily R',
        city: 'USA',
        img: '/feedback/user1.png',
        msg: 'This platform changed the way I stay in touch with my friends and family. The interface is smooth, and I love how easy it is to share my moments!'
    },
    {
        id: 2,
        name: 'Amit K',
        city: 'India',
        img: '/feedback/user2.png',
        msg: 'Finally, a social network that understands what I need! The privacy features are a game-changer, and I feel safer sharing my life online'
    },
    {
        id: 3,
        name: 'Sophie M',
        city: 'UK',
        img: '/feedback/user3.png',
        msg: "I joined just to explore, but now I can't imagine my day without it. The real-time chat and engaging communities make every interaction special!"
    },
    {
        id: 4,
        name: 'Javier L',
        city: 'Spain',
        img: '/feedback/user4.png',
        msg: 'Running my small business has never been easier! This platform helped me connect with customers, promote my products, and grow my brand'
    },
    {
        id: 5,
        name: 'Lucas T',
        city: 'Brazil',
        img: '/feedback/user5.png',
        msg: 'The perfect blend of fun and functionality! Whether I want to go live, discover trending content, or just catch up with friends, everything is right here!'
    },
    {
        id: 6,
        name: 'Nora S',
        city: 'CANADA',
        img: '/feedback/user6.png',
        msg: "I've tried many social platforms, but this one truly stands out! The experience feels personal, the connections feel real, and every feature just makes sense"
    },
    {
        id: 7,
        name: 'Amir S',
        city: 'CANADA',
        img: '/feedback/user6.png',
        msg: "This platform brings people closer in the best way possible! From reconnecting with old friends to making new ones, every moment here feels special"
    },
    {
        id: 8,
        name: 'Nazeer A.',
        city: 'CANADA',
        img: '/feedback/user6.png',
        msg: "A social network that actually listens to its users! The design is sleek, the features are powerful, and the experience is seamless. I’m hooked!"
    },
    {
        id: 9,
        name: 'Shariq M',
        city: 'UK',
        img: '/feedback/user3.png',
        msg: "I joined just to explore, but now I can't imagine my day without it. The real-time chat and engaging communities make every interaction special!"
    },
]

const Feedback = () => {
    const [seeMore, setSeeMore] = useState(false)
    const handleSeeMore = () => {
        setSeeMore(!seeMore)
    }
    return (
        <div className='relative section'>
            <h1 className='H2 text-center'>What Our Users Say</h1>
            <div className={`relative ${seeMore ? 'h-fit' : 'h-[1050px] 3xl:h-[1200px]'}  overflow-hidden flex flex-col gap-10 items-center`}>

                {/* cards */}
                <div className='flex flex-wrap justify-center gap-10 mt-10 sm:mt-20'>
                    {
                        feedbackDetails.map((feedbak, index) =>
                            <FeedbackCard key={index} index={seeMore ? false : index} feedbak={feedbak} />
                        )
                    }
                </div>

                {
                    !seeMore ?
                        <div className='flex flex-col items-center justify-center w-full h-fit'>
                            {/* button */}
                            <div className='absolute bottom-10 mx-auto z-10' onClick={handleSeeMore}>
                                <SecondaryButton text={'See More'} />
                            </div>

                            {/* fading / gradient */}
                            <div className=" pointer-events-none absolute bottom-0 left-0 w-full h-80 sm:h-32 bg-gradient-to-t from-secondaryColor via-secondaryColor/50 to-transparent"></div>
                        </div>

                        :
                        <div onClick={handleSeeMore}>
                            <SecondaryButton text={'See Fewer'}/>
                        </div>
                }
            </div>
        </div >
    )
}

export default Feedback
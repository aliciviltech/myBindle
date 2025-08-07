import React from 'react'
import SimpleCards from '../../components/cards/SimpleCards'


const cardsDetails = [
    {
        id: 1,
        title: '🔥 Seamless Connections',
        desc: 'Stay in touch with friends, family, and like-minded people with just a tap.'
    },
    {
        id: 2,
        title: '📸 Share Your Story',
        desc: 'Upload photos, videos, and updates to let the world know what’s happening in your life.'
    },
    {
        id: 3,
        title: '💬 Real-Time Chat',
        desc: "Whether it's a DM or a group conversation, connect instantly with smooth, lightning-fast messaging."
    },
    {
        id: 4,
        title: '🔒 Privacy First',
        desc: "Your data, your control. We prioritize your privacy with world-class security."
    },
    {
        id: 5,
        title: '🌎 Discover & Explore',
        desc: "Find trending content, join communities, and follow pages that match your interests."
    },
    {
        id: 6,
        title: '💼 Grow Your Business',
        desc: "Use our platform to market your brand, connect with customers, and build meaningful relationships."
    }
]

const Features = () => {
    return (
        <div className='section'>
            {/* heading */}
            <div className='centeredFlexCol gap-6 3xl:gap-10 text-center'>
                <h1 className='H2'>Features That Keep You Hooked!</h1>
                <p className='P2'>Meet, Chat, Share - Anytime, Anywhere!</p>
            </div>

            {/* cards */}
            <div className='mt-16 centeredFlexRow gap-10 3xl:mt-32 3xl:gap-20'>
                {
                    cardsDetails.map((card, index) =>
                        <SimpleCards key={index} card={card} h='244px' w='517px' />
                    )
                }
            </div>
        </div>
    )
}

export default Features
import React from 'react'

const SocialBtn = ({icon, desc, title}) => {
    return (
        <div className='w-[200px] h-[60px] xl:w-[250px] xl:h-[80px] bg-white rounded-full centeredFlexRow gap-2 text-black'>
            <div className='w-6 '>{icon}</div>
            <div>
                <p className='text-[10px] tracking-widest text-dimTextColor'>{desc}</p>
                <h1 className='P2'>{title}</h1>
            </div>
        </div>
    )
}

export default SocialBtn
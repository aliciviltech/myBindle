import React from 'react'

const SimpleCards = ({card, h, w}) => {
  return (
    <div className={`centeredFlexCol gap-4 3xl:gap-10 text-center shadow-simple rounded-lg sm:w-[300px] sm:h-[160px] 3xl:w-[517px] 3xl:h-[244px] px-[37px] py-[53px] `}>
        <h1 className='H3 '>{card.title}</h1>
        <p className='P3 '>{card.desc} </p>
    </div>
  )
}

export default SimpleCards
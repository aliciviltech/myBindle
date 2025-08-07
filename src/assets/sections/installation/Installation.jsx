import React from 'react'
import SimpleCards from '../../components/cards/SimpleCards'

const cardsDetails = [
    {
        id: 1,
        title: 'Download',
        desc: 'Open Play Store or App Store'
    },
    {
        id: 2,
        title: 'Install App',
        desc: 'The App will install automatically'
    },
    {
        id: 3,
        title: 'Ready To Use',
        desc: 'Sign up or login to start exploring'
    }
]

const Installation = () => {
    return (
        <div className='section centeredFlexCol gap-20'>
            {/* heading */}
            <div className='centeredFlexCol gap-[32px] text-center'>
                <h1 className='H2'>How to Install Our App</h1>
                <p className='P3'>Getting started is quick and easy! Follow these simple steps to install and start using MyBindle today.</p>
            </div>

            <div className='flex items-center xl:flex-col xsm:gap-10 3xl:gap-20'>
                {/* divider */}
                <div className='h-[400px] xl:w-[800px] 3xl:w-[1233px] mx-auto xl:h-[54px] flex flex-col justify-center xl:flex-row xl:justify-between gap-5 items-center z-10 xl:z-0 xl:px-10'>
                    <p className='3xl:text-[50px] text-primaryColor bg-gray-300 p-2 rounded-full'>01</p>
                    <div className="line bg-dimTextColor w-[1px] h-[30%]  xl:h-[1px] xl:w-[40%]"></div>
                    <p className='3xl:text-[50px] bg-gray-300 p-2 rounded-full'>02</p>
                    <div className="line bg-dimTextColor w-[1px] h-[30%]  xl:h-[1px] xl:w-[40%]"></div>
                    <p className='3xl:text-[50px] bg-gray-300 p-2 rounded-full'>03</p>
                </div>

                {/* cards */}
                <div className='flex flex-col flex-wrap xl:flex-row justify-center items-center gap-10'>
                    {
                        cardsDetails.map((card, index) =>
                            <SimpleCards key={index} card={card} h='200px' w='517px' />
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default Installation
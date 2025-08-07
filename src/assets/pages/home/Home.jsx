import React, { useEffect, useState } from 'react'
import Hero from '../../sections/hero/Hero'
import Features from '../../sections/features/Features'
import Functions from '../../sections/functions/Functions'
import Installation from '../../sections/installation/Installation'
import Donate from '../../sections/donate/Donate'
import Feedback from '../../sections/feedback/Feedback'
import Footer from '../../sections/footer/Footer'
import ArrowUpComp from '../../components/arrow/ArrowUpComp'
import InfoModal from '../../components/modals/InfoModal'

const Home = () => {


    // =================== scroll to top arrow =======================
    const [arrowUp, setArrowUp] = useState(false);
    const handleScroll = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    useEffect(() => {
        const handleArrow = () => {
            if (window.scrollY > 50) {
                setArrowUp(true)
            } else {
                setArrowUp(false)
            }
        }
        window.addEventListener('scroll', handleArrow)
        return () => {
            window.removeEventListener('scroll', handleArrow)
        }
    }, [])



    // =================== simple info modal =======================
    const [infoModal, setInfoModal] = useState(true)

    return (
        <div className='w-screen 3xl:w-[1900px] mx-auto bg-secondaryColor overflow-hidden'>
            <Hero />
            <Features />
            <Functions />
            <Installation />
            <Donate />
            <Feedback />
            <Footer />
            {
                arrowUp &&
                <div className='w-fit fixed bottom-10 right-6' onClick={handleScroll}>
                    <ArrowUpComp />
                </div>
            }
            {
                infoModal &&
                <div className='fixed top-0 left-0 w-screen h-screen p-4 sm:p-10 centeredFlexRow bg-black/70'>
                    <InfoModal setInfoModal={setInfoModal} text={'This website is develped on Figma based design with its width = 1900px. Moreover, it is made responsive to other screens like: dekstop, laptop, tablet, mobile etc.'} />
                </div>
            }
        </div>
    )
}

export default Home
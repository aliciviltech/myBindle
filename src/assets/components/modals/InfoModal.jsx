import { XIcon } from 'lucide-react'
import React from 'react'

const InfoModal = ({text, setInfoModal}) => {
  return (
    <div className='relative max-w-[500px] rounded-xl bg-white p-6 sm:p-10 flex flex-col gap-10'>
        <XIcon className='absolute top-6 right-6 cursor-pointer' onClick={()=>setInfoModal(false)} />
        <h1 className='text-xl mt-6'>Note:</h1>
        <p className='text-justify text-sm sm:text-lg leading-[30px]'>{text}</p>
    </div>
  )
}

export default InfoModal
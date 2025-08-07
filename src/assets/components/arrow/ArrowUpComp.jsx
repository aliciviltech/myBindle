import { ArrowUp } from 'lucide-react'
import React from 'react'

const ArrowUpComp = () => {
  return (
    <div className='group relative p-2 bg-primaryColor border border-white rounded-full w-fit cursor-pointer shadow-lg'>
      <ArrowUp color='white' />
      <div className='opacity-0 pointer-events-none group-hover:opacity-100 transition-all bg-white w-32 absolute top-[-50px] right-[0] p-2 shaddow-lg rounded-sm text-primaryColor border border-primaryColor text-center'>Scroll to top</div>
    </div>
  )
}

export default ArrowUpComp
import React from 'react'
import { BsBoxSeam } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import { IoIosCloudOutline } from "react-icons/io";
import { BsEnvelope } from "react-icons/bs";

const Services = () => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-gray-50 p-6 md:p-8'>
        <div className='flex flex-col items-center text-center p-4'>
        <BsBoxSeam className='text-center'/>
        <div className='text-[16px] font-medium'>
            <h2 className='mb-2'>Free shipping</h2>
            <p className='text-[12px]'>Oh, and we updated our return policy</p>
        </div>
        </div>

        <div className='flex flex-col items-center text-center  p-4'>
        <IoLocationOutline />
        <div className='text-[16px] font-medium'>
            <h2 className='mb-2'>Ref Stores</h2>
            <p className='text-[12px]'>We're all over the place</p>
        </div>
        </div>

        <div className='flex flex-col items-center text-center  p-4'>
        <IoIosCloudOutline />
        <div className='text-[16px] font-medium'>
            <h2 className='mb-2'>Committed to climate action</h2>
            <p className='text-[12px]'>And we have big plans</p>
        </div>
        </div>

        <div className='flex flex-col items-center text-center  p-4'>
        <BsEnvelope />
        <div className='text-[16px] font-medium'>
            <h2 className='mb-2'>Customer love</h2>
            <p className='text-[12px]'>We got you via email or text</p>
        </div>                        
        </div> 
      </div>  
  )
}

export default Services
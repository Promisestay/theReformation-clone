import React from 'react'

const Main = ({Image, Name, Text, alt, children}) => {
  return (
    <div className='relative w-full h-screen font-serif'>
        <img src={Image} alt={alt} className='w-full h-full object-cover'/>
        <div className='absolute inset-0 flex flex-col text-center items-center justify-center text-white px-4 sm:px-6 md:px-8 '>
          <span className='text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-semibold'>{children}</span>
         <h3 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium'>{Name}</h3>
         <p className='text-sm sm:text-base md:text-lg lg:text-xl max-w-prose'>{Text}</p>           
        </div>
    </div>
  )
}

export default Main
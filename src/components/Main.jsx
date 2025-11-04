import React from 'react'

const Main = ({Image, Name, Text, alt, children}) => {
  return (
    <div className='relative w-full h-screen md:h-screen lg:h-screen font-serif overflow-hidden'>
        <img src={Image} alt={alt} className='absolute inset-0 w-full h-full object-cover'/>
        <div className='absolute inset-0 bg-black/20' />
        <div className='relative z-10 flex flex-col text-center items-center justify-center h-full text-white px-4 sm:px-6 md:px-8 '>
          <span className='text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-semibold drop-shadow-lg max-w-full wrap-break-words'>{children}</span>
         <h3 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium'>{Name}</h3>
         <p className='text-sm sm:text-base md:text-lg lg:text-xl max-w-prose'>{Text}</p>           
        </div>
    </div>
  )
}

export default Main
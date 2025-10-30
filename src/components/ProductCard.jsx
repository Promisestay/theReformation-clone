import React from 'react'

const ProductCard = ({Image, name, text, alt}) => {
  return (
    <div className='flex flex-col mt-4 w-[calc(50%-0.25rem)] lg:w-[calc(33.333%-0.67rem)] xl:w-[calc(25%-0.75rem)]'>
        <div className='w-full'>
            <img src={Image} alt={alt} className='' />
            <h4 className='text-sm md:text-base font-medium p-2 px-1'>{name} </h4>
            <h5 className='font-medium text-sm sm:text-base px-1'>{text}</h5>
        </div>
    </div>
  )
}

export default ProductCard
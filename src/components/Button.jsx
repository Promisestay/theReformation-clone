import React from 'react'

const Button = ({buttName}) => {
  return (
    <div className='text-center mb-8'>
        <button className='border px-8 py-4 mt-6 font-medium hover:bg-black hover:text-white'>{buttName}</button>
    </div>
  )
}

export default Button
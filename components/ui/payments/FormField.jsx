import React from 'react'

const FormField = ({type,title, value, placeholder, handleChange, otherStyles}) => {
  return (
    <div className={`flex-1 justify-center space-y-5   ${otherStyles}`}>
      <span className={`text-lg   text-[#022360]/80 `}>{title}</span>

      <div className='mt-2 px-4 py-3 bg-black/5 items-center flex-row justify-between rounded border border-black/10 '>
       <input
            className={`text-[#4B5563]/80 text-base border-none outline-none w-full no-spinner`}
            type={type}
            value={value}
            placeholder={placeholder}
            onChange={handleChange}
            />
      </div>
    </div>
  )
}

export default FormField

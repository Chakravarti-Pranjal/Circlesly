"use client"
import React from 'react'
import { useRouter } from 'next/navigation';

const PaymentDetail = ({extraStyle}) => {
    const router = useRouter()
  return (
    <div className=''>
      <div className='border border-black/5 py-4 px-6 md:px-14'>
        <h3 className='font-semibold text-black/80'>Transaction Details </h3>
        <p className='text-black/30 text-md mt-1'>Thursday, Nov 18 2025</p>
      </div>
      <div className='border-b border-black/5  py-4 px-6 md:px-14'>
        <h3 className='font-semibold text-black/80'>Payment Method </h3>
        <p className='text-black/30 text-md mt-1'>Master Card</p>
      </div>
      <div className='border-b border-black/5  py-4 px-6 md:px-14'>
        <h3 className='text-lg font-bold '>Your Order </h3>
        <div className='flex justify-between items-center mt-2'>
            <p className='text-black/80 text-md mt-1'>Basic Subscription Card</p>
            <p className='text-[#022360] font-semibold'>$100</p>
        </div>
      </div>
      <div className='flex justify-between items-center border-b border-black/5  py-4 px-6 md:px-14'>
        <h3 className='font-semibold text-black/80'>Subtotal </h3>
        <p className='text-[#022360] font-semibold'>$100</p>
      </div>
      <div className='flex justify-between items-center border-b border-black/5  py-4 px-6 md:px-14'>
        <h3 className='text-black/30'>Applied Discount </h3>
        <p className='text-[#022360] bg-black/5 px-4 py-1 rounded-lg'>20% off</p>
      </div>
      <div className='flex justify-between items-center border-b border-black/5  py-4 px-6 md:px-14'>
        <h3 className='text-black/30'>Discount </h3>
        <p className='text-[#022360] '>-500$</p>
      </div>
      <div className='flex justify-between items-center py-4 px-6 md:px-14 text-[#022360] '>
        <h3 className='font-semibold'>Sub Total </h3>
        <p className=''>500$</p>
      </div>

      <div className='px-6 md:px-14'>
        <button className='bg-[#022360] text-white px-8 py-2.5 w-full mt-6 font-semibold cursor-pointer' onClick={()=> router.push('/')}>Back to Home</button>
      <button className= {`text-[#022360] border border-[#022360] px-8 py-2.5 w-full mt-3 font-semibold cursor-pointer ${extraStyle}`} onClick={()=> router.push('/student-panel')}>Go To Doubt Panel</button>
      </div>
    </div>
  )
}

export default PaymentDetail;

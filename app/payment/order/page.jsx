'use client'
import Link from 'next/link'
import React, { useState } from 'react'

const PaymentOrder = () => {
    const [discountCode, setDiscountCode] = useState()
  return (
    <div className='w-full py-10'>
        <div className=' flex flex-col mx-5  md:mx-auto md:w-4/12 shadow-lg border border-black/5 py-10 rounded-lg'>
            <h2 className='text-xl font-bold px-10'>Your Order</h2>
            <div className='flex items-center gap-4 my-5 px-10'>
                <div className='p-10 px-11 bg-black/10 rounded-md'>
                </div>
                <div className='flex items-center justify-between w-full font-semibold'>
                    <h3>Basic Plan</h3>
                    <p className='text-[#022360]'>$100</p>
                </div>
            </div>
            <hr className='border-black/10 p-0.5' />

            <div className='px-10 mt-3'>
                <div>
                    <h2 className=' font-semibold'>Discount Code</h2>
                    <div className='flex justify-between items-center bg-black/10 rounded-md p-1 my-2'>
                        <input 
                            type="text" 
                            value={discountCode}
                            onChange={(e)=> setDiscountCode(e.target.value)}
                            placeholder='Enter Discount Code'
                            className='border-none outline-none text-black/300  pl-4'
                            />
                        <button className='px-4 py-1.5 text-white bg-[#022360]  rounded-md cursor-pointer'>
                            Apply     
                        </button>    
                    </div>

                    <div className='flex items-center justify-between w-full font-semibold mt-6'>
                        <h3>Subtotal</h3>
                        <p className='text-[#022360]'>$100</p>
                    </div>
                    <div className='flex items-center justify-between w-full font-semibold my-2'>
                        <h3>Discount</h3>
                        <p className='text-[#022360]'>$100</p>
                    </div>
                </div>

            </div>

            <hr className='border-black/10 p-0.5 my-3' />

            <div className='px-10'>
                <div className='flex items-center justify-between w-full text-md text-[#022360]'>
                        <h3>Grand Total</h3>
                        <p className=''>$100</p>
                    </div>

                <Link href='/payment/details'>
                    <button className='px-4 py-3 text-white bg-[#022360]  rounded-md cursor-pointer mt-5 w-full'>
                            Continure To Payment     
                        </button> 
                </Link>
            </div>
        </div>
    </div>
  )
}

export default PaymentOrder

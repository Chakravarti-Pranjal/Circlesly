import PaymentDetail from '@/components/ui/payments/payment-details'
import Image from 'next/image'
import React from 'react'

const PaymentFailed = () => {
  return (
    <div className='w-full py-10'>
          <div className=' md:mx-auto mx-5 md:w-5/12 shadow-lg border border-black/5 py-10 rounded-lg'>
              <div className='flex flex-col mb-8 items-center justify-center'>
              <Image src='/images/error.png' height={150} width={150} />
                <h2 className=' text-2xl font-bold mt-2'>Error!</h2>
              <p className='text-black/30  mt-1'>Your payment has been failed.</p>
              </div>
    
              <PaymentDetail extraStyle="hidden" />
          </div>
        </div>
  )
}

export default PaymentFailed

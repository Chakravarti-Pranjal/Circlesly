"use client"
import FormField from '@/components/ui/payments/FormField'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

const PaymentDetails = () => {
  const router = useRouter()
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '', 
    fName: '',
    lName: '',
    expMonth: '',
    expYear: '',
    securityCode: '',
    country: '',
    address1: '',
    address2: '',
    city: '',
    pinCode: ''
  })

  const handleSubmit = () => {
    console.log(paymentForm);
    router.push('/payment/success')
  }


  return (
   <div className='w-full py-10'>
      <div className=' flex flex-col w-full  md:mx-auto md:w-7/12 shadow-lg border border-black/5 py-10 px-6 rounded-lg '>
        <div>
          <h1 className='text-2xl font-semibold'>Enter Information</h1>

          <div className='flex justify-items-start  items-center my-5 gap-2 mb-9'>
            <div className='p-0.5 border rounded-full border-black/50 cursor-pointer'>
              <div className='bg-[#022360] rounded-full p-2'></div>
            </div>
            <span className='text-md font-semibold'>Payment Card</span> 
            <span className='text-black/40 text-sm'>(eg. master card, visa card)</span>
          </div>

          <FormField type='number' 
            title='Card Number' 
            placeholder={'Enter your card number'} 
            value={paymentForm.cardNumber}
            handleChange={(e) => setPaymentForm({...paymentForm, cardNumber: e.target.value})}
            />

          <div className='my-6 flex items-center gap-5'>
            <FormField type='text' 
            title='First Name' 
            placeholder={'Enter your first name'} 
            value={paymentForm.fName}
            handleChange={(e) => setPaymentForm({...paymentForm, fName: e.target.value})}
            />
            <FormField type='text' 
            title='Last Name' 
            placeholder={'Enter your last name'} 
            value={paymentForm.lName}
            handleChange={(e) => setPaymentForm({...paymentForm, lName: e.target.value})}
            />
          </div>
          <div className='my-6 flex items-center gap-5'>
            <FormField type='number' 
            title='Expiration Month' 
            placeholder={'Enter your card expiration month'} 
            value={paymentForm.expMonth}
            handleChange={(e) => setPaymentForm({...paymentForm, expMonth: e.target.value})}
            />
            <FormField type='number' 
            title='Expiration Year' 
            placeholder={'Enter your card expiration year'} 
            value={paymentForm.expYear}
            handleChange={(e) => setPaymentForm({...paymentForm, expYear: e.target.value})}
            />
          </div>
          <div className='my-6 flex items-center gap-5 md:w-1/2'>
            <FormField type='number' 
            title='Security Code' 
            placeholder={'Enter your security code'} 
            value={paymentForm.securityCode}
            handleChange={(e) => setPaymentForm({...paymentForm, securityCode: e.target.value})}
            />
           
          </div>
        </div>

        <div className='mt-9'>
          <h1 className='text-2xl font-semibold'>Billing Address</h1>

          <FormField type='text' 
            title='Country' 
            placeholder={'Enter your country'} 
            value={paymentForm.country}
            otherStyles="mt-4"
            handleChange={(e) => setPaymentForm({...paymentForm, country: e.target.value})}
            />
          <FormField type='text' 
            title='Address line 1' 
            placeholder={'Enter your address'} 
            value={paymentForm.address1}
            otherStyles="mt-5"
            handleChange={(e) => setPaymentForm({...paymentForm, address1: e.target.value})}
            />
          <FormField type='text' 
            title='Address line 2 (Optional)' 
            placeholder={'Enter your address 2'} 
            value={paymentForm.address2}
            otherStyles="mt-5"
            handleChange={(e) => setPaymentForm({...paymentForm, address2: e.target.value})}
            />

            <div className='my-6 flex items-center gap-5'>
              <FormField type='text' 
              title='City' 
              placeholder={'Enter your city'} 
              value={paymentForm.city}
              handleChange={(e) => setPaymentForm({...paymentForm, city: e.target.value})}
              />
              <FormField type='number' 
              title='Postal Code' 
              placeholder={'Enter your postal code'} 
              value={paymentForm.pinCode}
              handleChange={(e) => setPaymentForm({...paymentForm, pinCode: e.target.value})}
              />
            </div>
        </div>

        <button className='px-6 py-3 bg-[#022360] text-white w-48 cursor-pointer' onClick={handleSubmit}>Send Payment</button>
      </div>
    </div>
  )
}

export default PaymentDetails

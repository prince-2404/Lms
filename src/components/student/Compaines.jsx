import React from 'react'
import { assets } from '../../assets/assets'

const Compaines = () => {
  return (
    <div className='pt-16'>
      <p className='text-base text-gray-500'>Trusted by learners from</p>
      <div className='flex flex-wrap items-center justify-center gap-6 md:gap-16 md:mt-10 mt-5'>
        <img src={assets.microsoft_logo} alt="Microsoft" />
        <img src={assets.walmart_logo} alt="Walmart" />
        <img src={assets.accenture_logo} alt="Accenture" />
        <img src={assets.adobe_logo} alt="Pdobe" />
        <img src={assets.paypal_logo} alt="Paypal" />
      </div>
    </div>
  )
}

export default Compaines

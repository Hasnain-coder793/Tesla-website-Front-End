import React from 'react'

export default function Discover() {
  return (
    <div className='fixed top-13 left-0 w-screen h-[400px] z-40  pt-10 bg-white text-black '>
     
     {/* Main div for whole three lists containers  */}

     <div className='flex justify-center gap-40 py-5'>

      {/* 1st list containers  */}

      <div className='flex flex-col gap-2'>

          <h1 className='text-gray-400'>Reources</h1>

          <ul className='flex flex-col gap-2 font-medium'>

            <li className='hover:underline'>Demo Derive</li>
            <li className='hover:underline'>Insurance</li>
            <li className='hover:underline'>Current offers</li>
            <li className='hover:underline'>Learn</li>
            <li className='hover:underline'>Video Guides</li>
            <li className='hover:underline'>Customer stories</li>
            <li className='hover:underline'>Events</li>
            <li className='hover:underline'>Safety</li>

          </ul>

     </div>

     {/* 2nd div container for lists */}
     
     <div className='flex flex-col gap-2'>

      <h1 className='text-gray-400'>Location Services</h1>

      <ul className='flex flex-col gap-2 font-medium'>

        <li className='hover:underline'>Find us</li>
        <li className='hover:underline'>Find a Collision Center</li>
        <li className='hover:underline'>Find a certified Installer</li>

      </ul>

     </div>

     {/* 3rd div container for the list  */}

     <div className='flex flex-col gap-2'>

      <h1 className='text-gray-400'>Company</h1>

      <ul className='flex flex-col gap-2 font-medium'>

        <li className='hover:underline'>About</li>
        <li className='hover:underline'>Careers</li>
        <li className='hover:underline'>Investors Relations</li>

      </ul>

     </div>

     </div>

    </div>
  )
}

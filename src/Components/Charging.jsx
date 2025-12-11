import React from 'react'

export default function Charging() {
  return (

    <div className='fixed top-13 left-0 w-screen h-[450px] z-40 pt-10 bg-white text-black '>

       {/* images div opening */}

      <div className="px-10 py-5 w-[70%] flex gap-5 flex-wrap">
        
        
       {/* item 1 */}

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/charging.jpeg" />
          
          <h1 className="text-center font-bold">Charging</h1>

          <div className="flex gap-2 justify-center">

            <h1 className='underline hover:font-medium'>Learn</h1>

          </div>
        </div>

        {/* item 2 */}

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/home-charging.jpeg" />

          <h1 className="text-center font-bold">Home Charging</h1>

          <div className="flex gap-2 justify-center">

            <h1 className='underline hover:font-medium'>Learn</h1>
            <h1 className='underline hover:font-medium'>Shop</h1>

          </div>

        </div>

        {/* item 3 */}
        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/supercharging.png" />

          <h1 className="text-center font-bold">SuperCharging</h1>

          <div className="flex gap-2 justify-center">

            <h1 className='underline hover:font-medium'>Learn</h1>
            <h1 className='underline hover:font-medium'>Find</h1>

          </div>
        </div>

        {/* item 4 */}

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/connector.png" />

          <h1 className="text-center font-bold">Wall connector for the business</h1>

          <div className="flex gap-2 justify-center">

            <h1 className='underline hover:font-medium'>Learn</h1>
            <h1 className='underline hover:font-medium'>order</h1>

          </div>

        </div>

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/business.png" />

          <h1 className="text-center font-bold">SuperCharging for business</h1>

          <div className="flex gap-2 justify-center">

            <h1 className='underline hover:font-medium'>Learn</h1>
            <h1 className='underline hover:font-medium'>Find</h1>

          </div>
        </div>
      </div>

      {/* image div closed */}

      {/* list div opening */}

      <div className="w-[20%] absolute right-7 top-15 flex border-l-2 border-gray-400 border-full pl-2 flex-col gap-5 font-medium">

        <ul>

          <li className='hover:underline'>Help Me Charge</li>
          <li className='hover:underline'>Charging Calculator</li>
          <li className='hover:underline'>Charging with NACS</li>
          <li className='hover:underline'>SupperCharger voting</li>
          <li className='hover:underline'>Host a SupperCharger</li>
          
         
        </ul>
      </div>
      {/* list div is closing */}
       

    </div>
  )
}

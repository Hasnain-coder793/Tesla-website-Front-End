import React from 'react'

export default function Energy() {
  return (

    <div className='fixed top-13 left-0 w-screen h-[400px] z-40 pt-10 bg-white text-black '>

       {/* images div opening */}

      <div className="px-15 py-5 w-[70%] flex gap-5 flex-wrap">
        
        
       {/* item 1 */}

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/solar.png" />

          <h1 className="text-center font-bold">Solar Panel</h1>

          <div className="flex gap-2 px-15">

            <h1 className='underline hover:font-medium'>Learn</h1>
            <h1 className='underline hover:font-medium'>order</h1>

          </div>
        </div>

        {/* item 2 */}
        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/roof.png" />

          <h1 className="text-center font-bold">Solar Roof</h1>

          <div className="flex gap-2 px-15">

            <h1 className='underline hover:font-medium'>Learn</h1>
            <h1 className='underline hover:font-medium'>order</h1>

          </div>
        </div>

        {/* item 3 */}

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/wall.png" />

          <h1 className="text-center font-bold">Solar Wall</h1>

          <div className="flex gap-2 px-15">

            <h1 className='underline hover:font-medium'>Learn</h1>
            <h1 className='underline hover:font-medium'>order</h1>

          </div>
        </div>

        {/* item 4 */}


        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/pack.png" />

          <h1 className="text-center font-medium">MegaPack</h1>

          <div className="flex gap-2 px-15">

            <h1 className='underline hover:font-medium'>Learn</h1>
            <h1 className='underline hover:font-medium'>order</h1>

          </div>

        </div>

      </div>

      {/* image div closed */}

      {/* list div opening */}

      <div className="w-[20%] absolute right-7 top-15 flex border-l-2 border-gray-400 border-full pl-2 flex-col gap-5 font-medium">

        <ul>

          <li className='hover:underline'>Schedule Consultation</li>
          <li className='hover:underline'>Why Solar</li>
          <li className='hover:underline'>Incentives</li>
          <li className='hover:underline'>Support</li>
          <li className='hover:underline'>Support</li>
          <li className='hover:underline'>Partner with Tesla</li>
          <li className='hover:underline'>Commercial</li>
          <li className='hover:underline'>ultilties</li>
          
         
        </ul>

      </div>

      {/* list div is closing */}
       

    </div>
  )
}

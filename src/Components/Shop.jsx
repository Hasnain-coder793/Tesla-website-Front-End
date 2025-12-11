import React from 'react'

export default function Shop() {
  return (

    <div className='fixed top-13 left-0 w-screen h-[350px] z-40 pt-10 bg-white text-black'>

      {/* Main container for the Itmes  */}
     
     <div className="py-5 w-full flex justify-center gap-5 flex-wrap">

        {/* item 1 */}

        <div className="flex flex-col gap-2">

          <img className="w-[220px]" src="/Images/home-charging.jpeg" />

          <h1 className="text-center font-bold">Charging</h1>
          
        </div>

        {/* item 2 */}

        <div className="flex flex-col gap-2">

          <img className="w-[220px]" src="/Images/tyre.jpeg" />

          <h1 className="text-center font-bold">Vehicle Accessries</h1>

        </div>

        {/* item 3 */}

        <div className="flex flex-col gap-2">

          <img className="w-[220px]" src="/Images/cap.png" />

          <h1 className="text-center font-bold">Apparel</h1>
         
        </div>

        {/* item 4 */}

        <div className="flex flex-col gap-2">

          <img className="w-[220px]" src="/Images/bag.jpeg" />

          <h1 className="text-center font-bold">Lifestyle</h1>
          
        </div>

        
     </div>
    </div>
  )
}
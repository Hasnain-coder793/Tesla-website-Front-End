import React from "react";

export default function Vehicles() {
  return (

    <div className="fixed top-13 left-0 w-screen h-[500px] bg-white text-black z-40 pt-10">
        
      {/* images div opening */}

      <div className="px-15 py-5 w-[70%] flex gap-5 flex-wrap">

        {/* Car 1 */}

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/model-s.png" />

          <h1 className="text-center font-bold">Model S</h1>

          <div className="flex gap-2 px-15">

            <h1 className="underline  transition duration-500 hover:font-medium">Learn</h1>
            <h1 className="underline transition duration-500 hover:font-medium">order</h1>

          </div>

        </div>

        {/* Car 2 */}

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/model-3.png" />

          <h1 className="text-center font-bold">Model 3</h1>

          <div className="flex gap-2 px-15">

            <h1 className="underline transition duration-500 hover:font-medium">Learn</h1>
            <h1 className="underline transition duration-500 hover:font-medium">order</h1>

          </div>
        </div>

        {/* Car 3 */}

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/model-y.png" />

          <h1 className="text-center font-bold">Model Y</h1>

          <div className="flex gap-2 px-15">

            <h1 className="underline transition duration-500 hover:font-medium">Learn</h1>
            <h1 className="underline transition duration-500 hover:font-medium">order</h1>

          </div>
        </div>

        {/* Car 4 */}

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/model-x.png" />

          <h1 className="text-center font-bold">Model X</h1>

          <div className="flex gap-2 px-15">

            <h1 className="underline transition duration-500 hover:font-medium">Learn</h1>
            <h1 className="underline transition duration-500 hover:font-medium">order</h1>

          </div>
        </div>

        {/* Car 5 */}

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/cybertruck.png" />

          <h1 className="text-center font-bold">Cyber Truck</h1>

          <div className="flex gap-2 px-15">

            <h1 className="underline transition duration-500 hover:font-medium">Learn</h1>
            <h1 className="underline transition duration-500 hover:font-medium">order</h1>

          </div>
        </div>

        {/* Car 6 */}

        <div className="flex flex-col">

          <img className="w-[220px]" src="/Images/inventory.png" />
          <h1 className="text-center font-bold">Inventory</h1>

          <div className="flex gap-2 px-15">

            <h1 className="underline transition duration-500  hover:font-medium">Learn</h1>
            <h1 className="underline transition duration-500 hover:font-medium">order</h1>

          </div>

        </div>

      </div>

      {/* image div closed */}

      {/* list div opening */}

      <div className="w-[20%] absolute right-7 top-15 flex border-l-2 border-gray-400 border-full pl-2 flex-col gap-7 font-medium">

        <ul>

          <li className="hover:underline">Full self Deriving(supervised)</li>
          <li className="hover:underline">Current offers</li>
          <li className="hover:underline">Demo offers</li>
          <li className="hover:underline">Trade-In</li>
          <li className="hover:underline">Vehicles Safety Support</li>
          <li className="hover:underline">Pre-Owned</li>
          <li className="hover:underline">Features</li>
          <li className="hover:underline">Help Me Charge</li>
          <li className="hover:underline">Help Me Chose</li>
          <li className="hover:underline">Compare</li>
          <li className="hover:underline">Safety</li>
          <li className="hover:underline">Fleet</li>
          <li className="hover:underline">Seml</li>
          <li className="hover:underline">Roadster</li>
          <li className="hover:underline">Robotaxi</li>

        </ul>

      </div>

      {/* list div is closing */}
    </div>
  );
}
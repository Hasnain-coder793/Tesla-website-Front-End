import React from "react";

export default function Paragraph() {
  return (
    <div className="w-screen min-h-[50vh] py-10">

      {/* Main container */}

      <div className="px-10 flex gap-8">

        {/* LEFT CARD SECTION */}
        <div className='flex items-center justify-between bg-[#f4f4f4] rounded-2xl overflow-hidden w-1/2 h-[250px]'>

          {/* Card container */}

          <div className="px-5 py-5 w-1/2">

            {/* Card title */}

            <h1 className="text-3xl font-bold mb-4">Current Offers</h1>

            {/* Card description */}

            <h2 className="text-lg mb-6">Explore limited Time offers on Tesla Vehicles</h2>

            {/* Action button */}

            <button 
            className="px-6 py-2 hover:bg-gray-200 transtion duration-300 bg-white rounded-md">
              Learn More
            </button>

          </div>

          {/* Image container next to card */}

          <div className="w-1/3 h-full">

            <img 
              src="/Images/Left.jpg" 
              className="w-full h-full object-cover"
              alt="Tesla offers"
            />

          </div>

        </div>

        {/* RIGHT CARD SECTION */}

        <div className="flex items-center justify-between bg-[#f4f4f4] rounded-2xl overflow-hidden w-1/2 h-[250px]">
            
          {/* Card container */}
          <div className="px-5 py-5 w-1/2">

            {/* Card title */}
            <h1 className="text-3xl font-bold mb-4">American Heroes</h1>

            {/* Card description */}
            <h2 className="text-lg mb-6">

              500% off military, first responders, healthcare, teachers and students.
            </h2>

            {/* Action button */}

            <button 
            className="px-6 py-2 hover:bg-gray-200 duration-300 bg-white rounded-m">
              Learn More
            </button>

          </div>

          {/* Image container */}
          <div className="w-1/3 h-full">

            <img 
              src="/Images/Right.jpg" 
              className="w-full h-full object-cover"
              alt="American Heroes"
            />

          </div>

        </div>

      </div>

    </div>
  );
}
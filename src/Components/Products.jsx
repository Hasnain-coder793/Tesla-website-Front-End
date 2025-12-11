import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { IoIosArrowForward } from "react-icons/io";
import { PiLessThan } from "react-icons/pi";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Pagination, Navigation } from "swiper/modules";

export default function Products() {
  return (
    <div className="relative w-screen h-[70vh] rounded-3xl">
      <div>

        {/* Custom Navigation Buttons */}

        <button className="prev  absolute left-5 top-1/2 -translate-y-1/2 p-3 bg-[#cbc9c9] text-black text-lg shadow z-10">
          <PiLessThan />
        </button>

        <button className="next absolute right-5 top-1/2 -translate-y-1/2 p-3 bg-[#cbc9c9] text-black text-lg shadow z-10">
          <IoIosArrowForward />

        </button>

      </div>

      <Swiper
        spaceBetween={50}
        slidesPerView={1.2}
        
        navigation={{
          nextEl: ".next",
          prevEl: ".prev",
        }}
        pagination={{ clickable: true }}
        modules={[Pagination, Navigation]}
        className="w-full h-full"
      >
        {/* Slide 1 */}
        <SwiperSlide className="px-5 relative">

          <div className="h-[90vh] rounded-3xl overflow-hidden">
            <img
              src="/Images/Solar-Panel.jpg"
              className="w-full h-[70vh] object-cover"
            />
            {/* Content Div - Bottom Left Corner */}

            <div className="absolute bottom-10 left-15">

              <h1 className="text-5xl text-white font-bold">Solar Panels</h1>
              <br />

              <h1 className="text-2xl text-white">Power your wall and reduce Electricity</h1>
              <br />

              <div className="flex gap-5 text-lg font-medium">

                <button 
                className="w-[200px] hover:bg-blue-700 transition duration-300 h-[45px] px-5 py-2 text-white bg-blue-500 rounded">
                  Order Now
                </button>

                <button 
                className="bg-white hover:bg-gray-300 transition duration-300 w-[200px] h-[45px] px-5 py-2 rounded">
                  Learn More
                </button>

              </div>

            </div>

          </div>

        </SwiperSlide>

        {/* Slide 2 */}

        <SwiperSlide className="relative">

          <div className="h-[90vh] rounded-3xl overflow-hidden">
            <img
              src="/Images/PowerWall.jpeg"
              className="w-full h-[70vh] object-cover"
            />
            {/* Content Div - Bottom Left Corner */}

            <div className="absolute bottom-10 left-10">

              <h1 className="text-5xl text-white font-bold">PowerWall</h1>
              <br />
              <h1 className="text-2xl text-white">Keep Your lights on During outages</h1>

              <br />
              <div className="flex gap-5 text-lg font-medium">

                <button 
                className="w-[200px] hover:bg-blue-700 transition duration-300 h-[45px] px-5 py-2 text-white bg-blue-500 rounded">
                  Order Now
                </button>

                <button 
                className="bg-white hover:bg-gray-300 transition duration-300 w-[200px] h-[45px] px-5 py-2 rounded">

                  Learn More
                </button>

              </div>

            </div>

          </div>

        </SwiperSlide>

        {/* Slide 3 */}

        <SwiperSlide className="relative">

          <div className="h-[90vh] rounded-3xl overflow-hidden">

            <img
              src="/Images/MegaPack.jpg"
              className="w-full h-[70vh] object-cover"
            />

            {/* Content Div - Bottom Left Corner */}

            <div className="absolute bottom-10 left-10">

              <h1 className="text-5xl text-white font-bold">MegaPack</h1>

              <br />
              <h1 className="text-2xl text-white">Massive Batteries for Massive Energy support</h1>

              <br />
              <div className="flex gap-5 text-lg font-medium">

                <button 
                className="bg-blue-500 hover:bg-blue-700 transition duration-300 w-[200px] h-[45px] px-5 py-2 text-white rounded">

                  Learn More
                </button>

                <button 
                className="bg-white hover:bg-gray-300 transition duration-300 w-[200px] h-[45px] px-5 py-2  rounded text-black">

                  Learn More
                </button>

              </div>

            </div>

          </div>

        </SwiperSlide>

        {/* Slide 4 */}

        <SwiperSlide className="px-10 relative">

          <div className="h-[90vh] rounded-3xl overflow-hidden">
            <img
              src="/Images/Solar-Roof.jpeg"
              className="w-full h-[70vh] object-cover"
            />
            {/* Content Div - Bottom Left Corner */}

            <div className="absolute bottom-10 left-15">

              <h1 className="text-5xl text-white font-bold">Solar Roof</h1>

              <br />
              <h1 className="text-2xl text-white">Generate Clean Energy with your roof</h1>

              <br />
              <div className="flex gap-5 text-lg font-medium">
                <button 
                className="w-[200px] hover:bg-blue-700 transition duration-300 h-[45px] px-5 py-2 text-white bg-blue-500 rounded">
                  Order Now
                </button>

                <button 
                className="bg-white hover:bg-gray-300 transition duration-300 w-[200px] h-[45px] px-5 py-2 rounded">

                  Learn More
                </button>

              </div>

            </div>

          </div>
        </SwiperSlide>

      </Swiper>

    </div>
  );
}
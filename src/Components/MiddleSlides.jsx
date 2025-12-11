import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { IoIosArrowForward } from "react-icons/io";
import { PiLessThan } from "react-icons/pi";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Pagination, Navigation } from "swiper/modules";

export default function MiddleSlides() {

  return (

    <div className="relative w-screen h-[70vh] rounded-3xl px-10">

      {/* Custom Navigation Buttons - SWAPPED ICONS */}

      <button 
      className="prev absolute left-5 top-1/2 -translate-y-1/2 p-3 bg-[#cbc9c9] text-black text-lg shadow z-10">

        <IoIosArrowForward /> {/* Right arrow on LEFT button */}

      </button>

      <button 
      className="next absolute right-5 top-1/2 -translate-y-1/2 p-3 bg-[#cbc9c9] text-black text-lg shadow z-10">

        <PiLessThan /> {/* Left arrow on RIGHT button */}

      </button>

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

        <SwiperSlide className="relative rounded-2xl overflow-hidden">

          <div className="h-[90vh]">

            <img src="/Images/Model-Y.jpg" className="w-full h-[70vh] object-cover" />

            <div className="absolute bottom-10 left-10 z-20">

              <h1 className="text-5xl text-white font-bold">Model Y</h1>

              <h1 className="text-2xl text-white">As low as 0% APR available</h1>
              <br />

              <div className="flex gap-5 text-lg font-medium">

                <button 
                className="w-[200px] hover:bg-blue-700 transition duration-300 h-[45px] text-white bg-blue-500 rounded">Order Now</button>

                <button 
                className="bg-white hover:bg-gray-300 transition duration-300 w-[200px] h-[45px] rounded">Learn More</button>

              </div>

            </div>

          </div>

        </SwiperSlide>

        {/* Slide 2 */}

        <SwiperSlide className="relative rounded-2xl overflow-hidden">

          <div className="h-[90vh]">

            <img src="/Images/Model-3.jpg" className="w-full h-[70vh] object-cover" />

            <div className="absolute bottom-10 left-10 z-20">

              <h1 className="text-5xl text-white font-bold">Model 3</h1>

              <h1 className="text-2xl text-white">2.99% APR available</h1>

              <br />

              <div className="flex gap-5 text-lg font-medium">

                <button 
                className="w-[200px] hover:bg-blue-700 transition duration-300 h-[45px] text-white bg-blue-500 rounded">Order Now</button>

                <button 
                className="bg-white transition duration-300 hover:bg-gray-300 w-[200px] h-[45px] rounded">Learn More</button>

              </div>

            </div>

          </div>

        </SwiperSlide>

        {/* Slide 3 */}

        <SwiperSlide className="relative rounded-3xl overflow-hidden">

          <div className="h-[90vh]">

            <img src="/Images/Cyber-Truck.jpg" className="w-full h-[70vh] object-cover" />

            <div className="absolute bottom-10 left-10 z-20">

              <h1 className="text-5xl text-white font-bold">Cyber Truck</h1>

              <h1 className="text-2xl text-white">3.99% APR available</h1>

              <br />

              <div className="flex gap-5 text-lg font-medium">

                <button 
                className="w-[200px] hover:bg-blue-700 transition duration-300 h-[45px] text-white bg-blue-500 rounded">Order Now</button>

                <button 
                className="bg-white hover:bg-gray-300 transition duration-300 w-[200px] h-[45px] rounded">Learn More</button>

              </div>

            </div>

          </div>

        </SwiperSlide>

        {/* Slide 4 */}

        <SwiperSlide className="relative rounded-3xl overflow-hidden">

          <div className="h-[90vh]">

            <img src="/Images/Model-X.jpg" className="w-full h-[70vh] object-cover" />

            <div className="absolute bottom-10 left-10 z-20">

              <h1 className="text-5xl text-white font-bold">Model X</h1>

              <h1 className="text-2xl text-white">3.99% APR available</h1>

              <br />

              <div className="flex gap-5 text-lg font-medium">

                <button 
                className="w-[200px] hover:bg-blue-700 transition duration-300 h-[45px] text-white bg-blue-500 rounded">Order Now</button>

                <button 
                className="bg-white hover:bg-gray-300 transition duration-300 w-[200px] h-[45px] rounded">Learn More</button>
              </div>

            </div>

          </div>

        </SwiperSlide>

        {/* Slide 5 */}

        <SwiperSlide className="relative rounded-3xl overflow-hidden">

          <div className="h-[90vh]">

            <img src="/Images/Model-S.jpg" className="w-full h-[70vh] object-cover" />

            <div className="absolute bottom-10 left-10 z-20">

              <h1 className="text-5xl text-white font-bold">Model S</h1>
              <h1 className="text-2xl text-white">3.99% APR available</h1>

              <br />

              <div className="flex gap-5 text-lg font-medium">

                <button 
                className="w-[200px] hover:bg-blue-700 transition duration-300 h-[45px] text-white bg-blue-500 rounded">Order Now</button>

                <button 
                className="bg-white hover:bg-gray-300 transition duration-300 w-[200px] h-[45px] rounded">Learn More</button>
                
              </div>

            </div>

          </div>

        </SwiperSlide>

      </Swiper>
    </div>
  );
}
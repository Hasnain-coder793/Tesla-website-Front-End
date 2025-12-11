import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { IoIosArrowForward } from "react-icons/io";
import { PiLessThan } from "react-icons/pi";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Pagination, Navigation, Autoplay } from "swiper/modules";

export default function TopSlides() {
  return (
    <div className="relative w-screen h-[70vh] mt-20">
      <div>
        {/* Custom Navigation Buttons - CORRECTED */}
        <button className="prev absolute left-5 top-1/2 -translate-y-1/2 p-3 bg-[#cbc9c9] text-black text-lg shadow z-10">
          <PiLessThan />
        </button>

        <button className="next absolute right-5 top-1/2 -translate-y-1/2 p-3 bg-[#cbc9c9] text-black text-lg shadow z-10">
          <IoIosArrowForward />
        </button>
        {/* navigation button div is closing */}
      </div>

      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        navigation={{
          nextEl: ".next",
          prevEl: ".prev",
        }}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        modules={[Pagination, Navigation, Autoplay]}
        className="w-full h-full"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="relative w-full h-[70vh]">
            <img
              src="/Images/Slide1.jpg"
              className="w-full h-[70vh] object-cover"
            />
            {/* Car Name and Button Div */}

            <div className="absolute top-10 left-[23%] translate-x-1/2">
              <br />

              <h1 className="text-center text-5xl text-white font-bold">
                Model 3
              </h1>

              <br />
              {/* Button div */}

              <div className="flex gap-5 text-lg font-medium">

                <button 
                className="w-[200px] h-[45px] px-5 py-2 text-white bg-blue-500 hover:bg-blue-700 rounded">
                  Order Now
                </button>

                <button 
                className="bg-white hover:bg-gray-200 w-[200px] h-[45px] px-5 py-2 rounded">

                  Learn More
                </button>

              </div>

              {/* button div closing */}

            </div>

            {/* Car name heading div Closing */}
          </div>

        </SwiperSlide>

        {/* Slide 2 */}

        <SwiperSlide>

          <div className="relative w-full h-[70vh]">

            <img
              src="/Images/Slide2.jpg"
              className="w-full h-[70vh] object-cover"
            />

            {/* Car Name and Button Div */}

            <div className="absolute top-10 left-[23%] translate-x-1/2">
              <br />
              <h1 className="text-center text-5xl text-white font-bold">
                Model Y
              </h1>

              <br />

              {/* Button div */}

              <div className="flex gap-5 text-lg font-medium">

                <button 
                className="w-[200px] h-[45px] px-5 py-2 text-white bg-blue-500 hover:bg-blue-700 rounded">

                  Order Now
                </button>

                <button 
                className="bg-white hover:bg-gray-200 w-[200px] h-[45px] px-5 py-2 rounded">
                  Learn More
                </button>

              </div>

              {/* button div closing */}

            </div>

            {/* Car name heading div Closing */}

          </div>

        </SwiperSlide>

        {/* Slide 3 */}

        <SwiperSlide>

          <div className="relative w-full h-[70vh]">
            <img
              src="/Images/Slide3.jpg"
              className="w-full h-[70vh] object-cover"
            />
            {/* Car Name and Button Div */}

            <div 
            className="absolute top-10 left-[23%] translate-x-1/2">
              <br />
              <h1 className="text-center text-5xl text-white font-bold">
                Cyber Truck
              </h1>
              <br />
              {/* Button div */}
              <div className="flex gap-5 text-lg font-medium">

                <button 
                className="w-[200px] h-[45px] px-5 py-2 text-white bg-blue-500 hover:bg-blue-700 rounded">

                  Order Now
                </button>

                <button className="bg-white hover:bg-gray-300 w-[200px] h-[45px] px-5 py-2 rounded">
                  Learn More
                </button>

              </div>

              {/* button div closing */}

            </div>

            {/* Car name heading div Closing */}

          </div>

        </SwiperSlide>

      </Swiper>
      
    </div>
  );
}
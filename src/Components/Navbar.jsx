import React, { useState } from "react";
import { MdOutlineContactSupport } from "react-icons/md";
import "remixicon/fonts/remixicon.css";
import Vehicles from "./Vehicles";
import Energy from "./Energy";
import Charging from "./Charging";
import Discover from "./Discover";
import Shop from "./Shop";

export default function Navbar() {
  const [vehicles, setvehicles] = useState(false)
  const [energy, setenergy] = useState(false)
  const [charging, setcharging] = useState(false)
  const [discover, setdiscover] = useState(false)
  const [shop, setshop] = useState(false)

  return (
    <div className="flex fixed top-0 left-0 text-black justify-between px-8 items-center z-50 bg-white cursor-pointer w-screen">
     
      <div>
        <img 
          className="w-[100px] h-20"
          src="https://images.seeklogo.com/logo-png/26/1/tesla-logo-png_seeklogo-269245.png" />
      </div>

      <div>
        {vehicles && (
          <div
            onMouseEnter={() => setvehicles(true)}
            onMouseLeave={() => setvehicles(false)}
          >
            <Vehicles />  
          </div>
        )}
        
        {energy && (
          <div
            onMouseEnter={() => setenergy(true)}
            onMouseLeave={() => setenergy(false)}
          >
            <Energy />
          </div>
        )}

        {charging && (
          <div
            onMouseEnter={() => setcharging(true)}
            onMouseLeave={() => setcharging(false)}
          >
            <Charging />
          </div>
        )}

        {discover && (
          <div
            onMouseEnter={() => setdiscover(true)}
            onMouseLeave={() => setdiscover(false)}
          >
            <Discover />
          </div>
        )}

        {shop && (
          <div
            onMouseEnter={() => setshop(true)}
            onMouseLeave={() => setshop(false)}
          >
            <Shop />
          </div>
        )}

        <ul className="flex gap-10 font-medium">
          
          {/* VEHICLES */}
          <li 
            className="hover:bg-gray-200 transition duration-500"
            onMouseEnter={() => setvehicles(true)}
            onMouseLeave={() => setvehicles(false)}
          >
            Vehicles
          </li>

          {/* ENERGY */}
          <li
            className="hover:bg-gray-200 transition duration-500"
            onMouseEnter={() => setenergy(true)}
            onMouseLeave={() => setenergy(false)}
          >
            Energy
          </li>

          {/* CHARGING */}
          <li
            className="hover:bg-gray-200 transition duration-500"
            onMouseEnter={() => setcharging(true)}
            onMouseLeave={() => setcharging(false)}
          >
            Charging
          </li>

          {/* DISCOVER */}
          <li
            className="hover:bg-gray-200 transition duration-500"
            onMouseEnter={() => setdiscover(true)}
            onMouseLeave={() => setdiscover(false)}
          >
            Discover
          </li>

          {/* SHOP */}
          <li
            className="hover:bg-gray-200 transition duration-500"
            onMouseEnter={() => setshop(true)}
            onMouseLeave={() => setshop(false)}
          >
            Shop
          </li>

        </ul>
      </div>

      <div className="flex gap-5 text-2xl">
        <i className="hover:bg-gray-300 transition duration-500 ri-question-line"></i>
        <i className="hover:bg-gray-300 transition duration-500 ri-global-line"></i>
        <i className="hover:bg-gray-300 transition duration-500 ri-account-circle-line"></i>
      </div>

    </div>
  );
}
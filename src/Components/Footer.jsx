import React from "react";

function Footer() {
  return (
    <div className="w-screen h-[20vh] relative">

      <div className="mt-5">

        <ul className="flex gap-5 justify-center">

          <li className="hover:underline cursor-pointer">Tesla 2025</li>
          <li className="hover:underline cursor-pointer">Privacy and legal</li>
          <li className="hover:underline cursor-pointer">Vehicals Recalls</li>
          <li className="hover:underline cursor-pointer">contact</li>
          <li className="hover:underline cursor-pointer">News</li>
          <li className="hover:underline cursor-pointer">Get Updates</li>
          <li className="hover:underline cursor-pointer">Locations</li>
          <li className="hover:underline cursor-pointer">Learn</li>

        </ul>

      </div>

      <br /><br />

      <div className="fixed bottom-0 z-50 shadow-xl  w-screen bg-[#fffefe] flex gap-3 justify-center text-black  py-3">
        <input 
          type="text" 
          placeholder="Ask questions" 
          className="px-4 py-2 border border-gray-300 rounded-l-lg w-[500px]"
        />
        <button 
        className="px-4 py-2 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600">
          Search
        </button>

      </div>
      
    </div>
  );
}

export default Footer;
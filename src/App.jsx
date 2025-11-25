import React, { useState } from "react";
import { motion } from "motion/react";
import "remixicon/fonts/remixicon.css";
import { X } from "lucide-react";

export default function App() {
  const [FirstName, setFirstName] = useState("");
  const [number, setTnumber] = useState("");
  const [LastName, setLastName] = useState("");
  const [task, settask] = useState([]);

  const SubmitHandler = (event) => {
    event.preventDefault();
    console.log("Form is submitted successfully");

    const CopyTask = [...task];
    console.log(CopyTask);
    CopyTask.push({ FirstName, LastName, number });
    settask(CopyTask);
    setLastName("");
    setFirstName("");
    setTnumber("");
  };

  const DeleteNumber=(idx)=>{
    const CopyTask=[...task];
    CopyTask.splice(idx,1);
    
    settask(CopyTask);
  }

  return (
    <div className="h-screen lg:flex bg-black">
      {/* Left Section */}
      <form
        onSubmit={SubmitHandler}
        className="flex  flex-col  px-30 py-7 h-full text-black  lg:w-1/2  gap-4 
        bg-[url('https://cdn.pixabay.com/video/2021/09/08/87789-602074264_tiny.jpg')]"
      >
        <h1 className="text-3xl font-bold text-center">
          Contact Book <i class="ri-git-repository-line"></i>
        </h1>

        {/* 1st name Input */}
        <input
          className="hover:bg-gray-200 hover:scale-101 border-3  cursor-pointer w-[500px] font-medium rounded-2xl px-5 py-2"
          type="text"
          placeholder="Enter 1st name"
          value={FirstName}
          onChange={(event) => setFirstName(event.target.value)}
        />

        {/* Last name input */}
        <input
          className="hover:bg-gray-200 hover:scale-101 h-10 border-3 border-black w-[500px] rounded-2xl px-5 py-2"
          type="text"
          placeholder="Enter last name:"
          value={LastName}
          onChange={(event) => setLastName(event.target.value)}
        />

        {/* Number Input */}
        <input
          className="hover:bg-gray-200 hover:scale-101 h-10 border-3 border-black w-[500px] rounded-2xl px-5 py-2"
          type="text"
          placeholder="Enter the no:"
          value={number}
          onChange={(event) => setTnumber(event.target.value)}
        />

        {/* Button */}
        <motion.button
          whileTap={{
            scale: 0.9,
          }}
          type="submit"
          className=" bg-black px-5 py-2 w-[500px] text-white rounded-[5px]"
        >
          Add Contact
        </motion.button>
      </form>

      {/* Right Section */}
      <div className="px-10 bg-[url('https://static.vecteezy.com/system/resources/previews/025/872/098/non_2x/abstract-black-texture-background-hexagon-gradient-effect-vector.jpg')] bg-cover lg:w-1/2 py-5 lg:border-l-4">
        <div className="flex text-white text-3xl font-bold">
          <h1 className=" mt-3">Contact List</h1>
          <i className="p-4 font-bold  ri-contacts-book-3-line">:</i>
        </div>

        <br />

        <div className="flex flex-wrap gap-5 h-full overflow-auto text-black">
          {task.map(function (elm, idx) {
            return (
              <div
                key={idx}
                className="h-60 px-5 py-15 text-black text-xl w-55 rounded-2xl bg-cover 
                bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRScg-F0-n7uC3MnEu_TQl_-7bxIAmE54TlBQ&s')] text-black "
              >
                <h3 className="leading-tight  font-bold">
                  <i className="ri-user-fill"></i>:{elm.FirstName}{" "}
                  {elm.LastName}
                </h3>

                <h3 className="mt-2 leading-tight font-medium text-gray-400">
                  <i className="ri-phone-fill"></i>: {elm.number}
                </h3>

                <button
                onClick={()=>{
                  DeleteNumber(idx);
                }}
                 className="px-30 py-15  h-4 w-4">
                  <X className="inline-block text-3xl hover:bg-red-500 rounded-full " />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

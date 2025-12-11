import React from 'react'

function VideoSection() {
  return (
    <div className='relative text-white flex gap-5 px-10 py-5 w-screen h-[80vh]'>

        <video 
          src="/Images/video.webm" 
          controls
          autoPlay
          muted
          loop
          className="w-[75%] rounded-2xl overflow-hidden h-full object-cover"
        ></video> 
        
         <div className='absolute left-20 bottom-25'>

            <h1 className='text-5xl font-bold'>Full Self Deriving (Supvervised) </h1>

            <br />
            <div className='flex gap-5 text-black text-lg'>
                <button 
                className='px-5 hover:bg-blue-700 transition duration-300 text-white  bg-blue-500 rounded-lg w-[150px] h-[40px]'>Demo Derive</button>

                <button 
                className='px-5 hover:bg-gray-300 transition duration-300  bg-white rounded-lg w-[150px] h-[40px]'>View Port</button>
            </div>

        </div>

        {/* STEP 1: Wrap image in relative container */}

        <div className="relative w-[35%]">

          {/* STEP 3: Update image classes */}

          <img 
            className='rounded-2xl overflow-hidden h-full object-cover w-full' 
            src="/Images/red.jpeg"
          />
          
          {/* STEP 2: Move this div inside image container */}
          
          <div className='absolute left-10 bottom-20'>

              <h1 className='text-5xl font-medium'>Features That come Standard </h1>

              <br />
              <div className='flex gap-5 text-black text-lg'>
                  <button 
                  className='hover:bg-blue-700 transtion duration-300 text-white px-5  bg-blue-500 rounded-lg w-[150px] h-[40px]'>Discover</button>
            
              </div>

          </div>

        </div>

    </div>
  )
}

export default VideoSection
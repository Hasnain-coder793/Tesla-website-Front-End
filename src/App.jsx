import React from 'react'
import Navbar from './Components/Navbar'
import TopSlides from './Components/TopSlides';
import MiddleSlides from './Components/MiddleSlides';
import Paragraph from './Components/Paragraph';
import VideoSection from './Components/VideoSection';
import Products from './Components/Products';
import Footer from './Components/Footer';

export default function App() {

  
  return (
    <div className=''>
      <Navbar/>
      <div className='flex flex-col gap-10'>
      <TopSlides/>
      <MiddleSlides/>
      <Paragraph/>
      <VideoSection/>
      <Products/>
      <Footer/>
      </div>
    </div>
  )
}

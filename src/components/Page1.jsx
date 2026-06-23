import React from 'react'
import { FaFacebook,FaInstagram,FaWhatsapp,FaTwitter} from "react-icons/fa6";
const Page1 = () => {
  return (
    <div className='basa w-full gap-2'>
    <div className="h-[15vh] w-full px-5 py-2 text-white flex gap-20 border-b-2 border-white overflow-auto md:overflow-visible  ">
  <div className='flex gap-10 '>
  <img className=' p-2 h-[10vh] w-[20vh] object-fit' src="../../../public/assets/agora-logo.png" alt="" />
  <div className='py-4 flex text-center justify-center gap-10 ml-4 '>
  <div className='w-30'><h1>Home</h1></div>
  <div className='w-30'><h1>ABOUT AGORA</h1></div>
  <div className='w-30'> <h1>OUR ROOMS</h1></div>
  <div className='w-30'><h1>OUR GALLERY</h1></div>
  <div className='w-30'><h1>CONTACT US</h1></div>
   </div>
  </div>
  <div className='flex  mt-3 h-[2vh] ml-40'>
<div className='p-1 '><FaFacebook style ={{color:'white',fontSize:'25px'}} /></div>
<div className='p-1'><FaTwitter style ={{color:'white',fontSize:'25px'}} /> </div>
<div className='p-1'><FaInstagram style ={{color:'white',fontSize:'25px'}} /> </div>

<div className='p-1 '><FaWhatsapp style ={{color:'white',fontSize:'25px'}} /></div>
 </div>
  <div classNAME='py-7 ml-70'><button className=' w-50 h-10  mt-3 bg-amber-500 text-white rounded-4xl'>BOOK NOW!</button></div>
       </div>
        <div className ='h-[40vw] w-full text-white  flex  items-center justify-center relative backdrop-opacity-90'>
       <div>
         <p className='text-center text-sm  md:text-xl '>THE ULTIMATE LUXURY EXPERIANCE</p>
        <h1 className='EB text-center text-4xl md:text-6xl mt-4'>ENJOY THE BEST</h1> 
        <h1 className='EB text-center text-4xl md:text-6xl mt-4'>MOMENTS OF LIFE</h1>
   
   
        
      
        </div> 
        <div className='flex gap-3 absolute bottom-6 left-6'>
        <button className='h-12 w-12 p-2 rounded-full bg-[#b48347]/60 hover:bg-orange-800 transition-colors'><svg xmlns="http://www.w3.org/2000/svg" width="30" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left-icon lucide-chevron-left"><path d="m15 18-6-6 6-6"/></svg></button>
        <button className='h-12 w-12 p-2 rounded-full  bg-[#b48347]/60 hover:bg-orange-800 transition-colors opacity-100'> <svg xmlns="http://www.w3.org/2000/svg" width="30" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg></button>
        </div>
      
       
       </div>
    </div>
  )
}

export default Page1

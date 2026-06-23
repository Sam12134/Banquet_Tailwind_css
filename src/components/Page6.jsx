import React from 'react'

const Page6 = () => {
  return (
   <div>
     <div className='casa  bg-red-300 flex item-center justify-center px-20 py-50  item-center '>
 
 
 <div className='flex flex-col md:grid grid-cols-3  gap-10 '>
 <div>
 <p className='h-8 w-4 text-center font-light text-yellow-600 text-lg whitespace-nowrap '>ENJOY EVERY MOMENT</p>
 <h1 className='mb-4 item-start text-4xl item center text-white font-serif-bold'>Video's<br/> of Banquets</h1>
 <p className='text-white'>it is a long established fact that a reader<br/>
 will be distracted by the readable<br/>
  content  of a page when looking at its<br/>
   layout. The point of using...</p>
   <button className='rounded-4xl  font-bold p-5 mt-6 whitespace-nowrap w-50 bg-yellow-600 '>SEE OUR VIDEO'S</button>
 </div>
 <div className='col-span-2 grid grid-cols-1  gap-5 md:grid-cols-2  md:gap-2 object-contain  '>
 <div className ="h-[40vh] w[40vh] grid  ">
 <img className=' h-full w-full object-fit' src="../../../public/assets/video-1.webp" alt="" /> '
 </div>
 <div className='h-[40vh] w[40vh] grid'>
 <img className=' h-full w-full object-fit' src="../../../public/assets/video-2.webp" alt="" />'
 </div>
 </div>
 </div>
 </div>
   </div>
  )
}

export default Page6

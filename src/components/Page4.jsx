import React from 'react'

const Page4 = () => {
  return (
    <div className='w-full bg-black'>
      <div className='bg-zinc-700  flex flex-col justify-between overflow-x-hidden md:overflow-visible '>
 <div className='bg-zinc-700 ml-43 mt-7 '>
 <p className='h-8 w-4 text-center font-light text-yellow-600 text-lg whitespace-nowrap '>ENJOY EVERY MOMENT</p>
  <h2 className='mt-7 text-white font-serif mb-4 item-start text-5xl item center  '>Gallery of Banquets</h2>
 </div>
 <div className="p-2 grid  bg-zinc-700 h-[300vh] md:h-[150vh] lg:h-[100vh] md:justify-center ">
 <div className='p-2  h-[70vh] w-[150vh]  grid grid-cols-1sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3  gap-5 
  mt-20'>
 <div className=''>
 <img className ='   h-[50vh] w-[50vh] object-fit' src="../../../public/assets/gallery-1.webp" alt="" />
 
 </div>
 <div><img className='   h-[50vh] w-[50vh]  object-fit' src="../../../public/assets/gallery-2.webp" alt="" />
 </div>
 <div><img className='   h-[50vh] w-[50vh] object-fit' src="../../../public/assets/gallery-3.webp" alt="" />
 </div>
 <div><img className='   h-[50vh] w-[50vh] object-fit' src="../../../public/assets/gallery-4.webp" alt="" />
 </div>
 <div><img className='   h-[50vh] w-[50vh] object-fit' src="../../../public/assets/gallery-5.webp" alt="" />
 </div>
 <div> <img className='   h-[50vh] w-[50vh] object-fit' src="../../../public/assets/gallery-6.webp" alt="" />
 </div>
 </div>
 
 </div>
 

      </div>
      <div className=' h-[20vh] flex justify-center bg-white'>
  
 </div>
 <div className=' h-[20vh] flex justify-center items-center bg-white'>
 <button className='m-4 border-8 w-70 h-20 py-2 text-3xl rounded-full whitespace-nowrap bg-black text-white '>
    SEE OUR GALLERY</button>
 </div>
    </div>
  )
}

export default Page4

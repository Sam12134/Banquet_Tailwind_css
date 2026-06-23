
import React from 'react'

const Page4 = () => {
  return (
    <div className =' w-screen md:h-full flex-col text-center relative '>
<div className=' leading-loose p-10 mt-4   bg-gray-600 w-screen flex-col text-start justify-center md:h-screen md:text-8xl font-extrabold text-white '>
 <p className='h-8 w-4 text-center font-light text-yellow-600 text-lg whitespace-nowrap '>ENJOY EVERY MOMENT</p>
  <h1 className='mb-4 item-start text-4xl item center'>Gallery of Banquets</h1>
  
<div className='h-full w-full mt-20  overflow-hidden '>
<div class=" p-10 h-full w- [50vw] mt-4 grid grid-cols-2 md:max-xl:grid-cols-2 lg:grid-cols-3 gap-10 md:absolute top-30">
<div class=" bg-orange-100 px-0 text-4xl md:text-lg object-cover h">
 <img className='  h-full w-full object-fit' src="../../../public/assets/gallery-1.webp" alt="" />
 
 </div>
 <div class=" bg-orange-100 px-0 py-0text-4xl md:text-lg">
 <img className='  h-full w-full object-fit' src="../../../public/assets/gallery-2.webp" alt="" />
 
 </div>
 <div class=" bg-orange-100 px-0 py-0text-4xl md:text-lg">
 <img className='  h-full w-full object-fit' src="../../../public/assets/gallery-3.webp" alt="" />
 
 </div>
 <div class=" bg-orange-100 px-0 py-0 text-4xl md:text-lg">
 <img className='  h-full w-full object-fit' src="../../../public/assets/gallery-4.webp" alt="" />
 
 </div>
 <div class=" bg-orange-100 px-0 py-0 text-4xl md:text-lg">
 <img className='  h-full w-full object-fit' src="../../../public/assets/gallery-5.webp" alt="" />
 
 </div>
 <div class=" bg-orange-100 px-0 py-0text-4xl md:text-lg">
 <img className='  h-full w-full object-fit' src="../../../public/assets/gallery-6.webp" alt="" />
 
 </div>

  </div>
</div>
</div>
<div className='h-80 px-5 md:py-40'> 
  <button className='m-4 border-8 w-70 h-20 py-2 text-3xl rounded-full whitespace-nowrap bg-black text-white '>
    SEE OUR GALLERY</button></div>
</div>
  )
}

export default Page4
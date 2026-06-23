import React from 'react'

const Page2 = () => {
  return (
    <div className='h-full w-full bg-green-400 flex relative '>
    <div className='h-full w-4/8 bg-orange-50'>
  
    </div>
  
    <div className='h-full w-full bg-blue-600 overflow-hidden '>
    <img className=' h-full w-full object-fit' src="../../../public/assets/about-banner.webp" alt="" />
    </div>
    <div className=' rounded-3xl bg-red-300 h-[450px] w-[250px] absolute top-0 left-30   md:w-[80vh] md:absolute   '>
  {/* welcome to agaro */}
  <div className=' w-full bg-white p-8 flex-col text-center justify-center lg:h-[90vh]  '>
    <div>
    <p className=' whitespace-nowrap px-5 items-start text-sm text-yellow-500'>WELCOME TO AGORA</p>
  </div>
  <div>
    <h1 className='whitespace-nowrap px-5 item-center leading-snug text-2xl font-bold md:text-4xl lg:text-5xl'>No.1 Banquet<br/>in the Kolkata</h1>
  <p className='text-center mt-5'>it is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout .the point of using Lorem ipsum is that it has a more-or -less normaldistribution of letters, as opposed to using
  </p>
  </div>
  <div>
  <img className=' text-center p-4 h-[20vh] w-full object-fit' src="../../../public/assets/about-video.webp" alt="" />
  </div>
  <div className='h-full w-full grid md:flex text-center justify-between gap-2'>
    <div className='flex-col text-start'>
    <h1 className="md:font-semibold ml-4 mt-2">RESERVATIONS</h1>
    <p className='text-yellow-600 md:text-2xl'>+91 1234567890</p>
    </div>
    <button className='h-[5vh] w-30 item-center mt-4 mr-4 bg-black text-white rounded-4xl'>More Info</button>
  </div>
  </div>
  
  {/* welcome to agaro */}
    </div>
  </div>
  )
}

export default Page2

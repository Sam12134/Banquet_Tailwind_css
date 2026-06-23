import React from 'react'

const Page7 = () => {
  return (
    <div className="h-full md:h-[60vw]  px-10 py-10 ">
    <div className='  md:h-[40vw] h-[100vw] rounded-2xl shadow-amber-50'>
    <div className='relative h-60  rounded-xl py-15 px-10 font-serif leading-loose'>
      <h3 className='text-yellow-600'>TESTIMONALS</h3>
      <h1 className='profile text-3xl whitespace-nowrap md:text-6xl font-extrabold'>What customer's Say?</h1>
      <div className='flex gap-3 absolute bottom-6 right-6 '>
         <button className='h-12 w-12 p-2  bg-gray-900 opacity-70'><svg xmlns="http://www.w3.org/2000/svg" width="30" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left-icon lucide-chevron-left"><path d="m15 18-6-6 6-6"/></svg></button>
         <button className='h-12 w-12 p-2  bg-gray-900 opacity-70'> <svg xmlns="http://www.w3.org/2000/svg" width="30" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg></button>
         </div>
    </div>
    <div className='h-80  flex-cols gap-2 p-4 md:flex md:gap-5  '>
    <div className='h-[20vh] w-[20vh]'>
    <div className='mb- w-[20vh] h-[20vh] bg-red-600 rounded-full object-cover'>
      <img className='item-center rounded-full h-full w-full object-fit' src="../../../public/assets/photo.webp" alt="" />
      </div>
    </div>
      <div className='profile w-full '>
        <h1 className='text-3xl mb-3 font-serif'>Mahendra Ray</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus necessitatibus error harum quos veniam voluptatem numquam ratione quo tempora molestiae architecto in sint obcaecati iusto ex, quisquam voluptatibus vitae fugit cumque! Ratione.</p>
      </div>
    </div>
    </div>
    </div>
  )
}

export default Page7

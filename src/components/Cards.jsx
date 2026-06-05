import React from 'react'

const Cards = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.25" className=' bg-[#F1F1F1] border-t-[1px] border-zinc-400'>
      <div className="card h-[33rem] bg-[#004D43] mt-[5rem] mx-[2rem] rounded-[1rem] flex items-center justify-center relative">
        <img className='h-[5rem]' src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
        <button className='py-1 px-4 border-[2px] border-[#CDEA68] text-[#CDEA68] rounded-full font-["neue"] text-[1.3rem] absolute top-112 left-10'>2019-2025</button>
      </div>
      <div className="cardcontainer h-[33rem] mt-[2rem] mb-[5rem] mx-[2rem]  flex items-center justify-center gap-5">
        <div className="cards w-full h-full bg-[#212121] rounded-[1rem] flex items-center justify-center gap-5 relative">
          <img className='h-[7rem]' src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
          <button className='py-1 px-3 border-[2px] border-white text-white rounded-full font-["neue"] text-[1.3rem] absolute top-110 left-10'>RATING 5.0 ON CLUTCH</button>
        </div>
        <div className="cards w-full h-full bg-[#212121] rounded-[1rem] flex items-center justify-center gap-5 relative">
          <img className='h-[9rem]' src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
          <button className='py-1 px-3 border-[2px] border-white text-white rounded-full font-["neue"] text-[1.3rem] absolute top-110 left-10'>BUSINESS BOOTCAMP ALUMNI</button>
        </div>
      </div>
    </div>
  )
}

export default Cards
import React from 'react'
import { motion } from 'framer-motion'

const Marquee = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed=".2" className='w-full py-10 bg-[#004D43] rounded-tl-[1.5vw] rounded-tr-[1.5vw] pb-100'>    
      <div className='text text-white border-t-[1px] border-b-[1px] border-[#a3a3a3] flex pr-20 mt-18 mb-10 overflow-hidden'>
        <motion.h1 
          initial={{ x: 0 }} 
          animate={{ x: "-100%" }} 
          transition={{ ease: "linear", repeat: Infinity, duration: 10 }} 
          className='text-[27vw] leading-none whitespace-nowrap font-["founders"] -mt-19 -mb-10'>
          WE ARE OCHI
        </motion.h1>
        <motion.h1 
          initial={{ x: 0 }} 
          animate={{ x: "-100%" }} 
          transition={{ ease: "linear", repeat: Infinity, duration: 10 }} 
          className='text-[27vw] leading-none whitespace-nowrap font-["founders"] -mt-19 -mb-10'>
          WE ARE OCHI
        </motion.h1>
      </div>
    </div>
  )
}

export default Marquee

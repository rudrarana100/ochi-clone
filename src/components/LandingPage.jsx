import { motion } from "framer-motion";
import React from "react";
import { FaArrowUpLong } from "react-icons/fa6";

const LandingPage = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.3" className="w-full h-screen bg-[#F1F1F1] pt-1">
      <div className="textstructure mt-32 px-12">
        {["we create", "eye-opening", "presentations"].map((item, idx) => {
          return (
            <div className="masker ">
                <div className="w-fit flex">
                    {
                        idx === 1 && <motion.div initial={{width: 0}} animate={{width: '10vw'}} transition={{ease: [0.76,0,0.24,1], duration:1, delay:1,}} className="w-[10vw] h-[6vw] mr-[1vw] bg-[#004D43] relative top-3 rounded flex items-center justify-center">
                          <img className="h-[2rem]" src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
                        </motion.div>
                    }
                    <h1
                key={idx}
                className='uppercase text-[9.5vw] font-["founders"] leading-[7vw] '
              >
                {item}
              </h1>
                </div>
              
            </div>
          );
        })}
      </div>
      <div className='border-t border-[#B2B2B2] mt-28 flex items-center justify-between font-["neue"] py-5 px-12'>
        {[
          "For public and private companies",
          "From the first pitch to IPO",
        ].map((item, idx) => {
          return (
            <h3
              className="text-md font-light tracking-tight leading-none"
              key={idx}
            >
              {item}
            </h3>
          );
        })}
        <div className="start flex items-center justify-center gap-2">
          <button className="py-1 px-4 border-[1px] border-[#212121] rounded-full uppercase font-light text-sm">
            Start the project
          </button>
          <div className="w-7 h-7 rounded-full border-[1px] border-[#212121] flex items-center justify-center ">
            <FaArrowUpLong className="rotate-45" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

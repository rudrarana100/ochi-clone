import React from "react";

const About = () => {
  return (
    <>
      <div data-scroll data-scroll-section data-scroll-speed="-.7" className="w-full bg-[#CDEA68] rounded-tl-[1.5vw] rounded-tr-[1.5vw]">
        <div className=" py-24 px-15">
          <h1 className='font-["neue"] text-[3.7vw] leading-none'>
            Ochi is a strategic presentation agency for forward-thinking
            businesses that need to raise funds, sell prod­ucts, ex­plain
            com­plex ideas, and hire great peo­ple.
          </h1>
        </div>
        <div className="w-full border-t-[1px] border-t-[#99b044] font-['neue'] flex gap-5">
          <div className="w-1/2 pt-3 px-15">
            <h1 className="text-[4vw]">Our Approach:</h1>
            <button className="px-6 py-4 bg-zinc-900 rounded-full text-white text-[1vw] uppercase flex items-center gap-10">
              Read More
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </button>
          </div>
          <div className="w-1/2 h-[70vh] mt-4 mb-8 rounded-[1vw]">
            <img
              className="rounded-[1vw]"
              src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-663x469.jpg"
              alt=""
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default About;

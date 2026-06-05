import React, { useEffect, useState } from "react";

const Ready = () => {
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    window.addEventListener("mousemove", (e) => {
      let mouseX = e.clientX;
      let mouseY = e.clientY;

      let deltaX = mouseX - window.innerWidth / 2;
      let deltaY = mouseY - window.innerHeight / 2;

      var angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setRotate(angle - 180);
    });
  });

  return (
    <div data-scroll data-scroll-section data-scroll-speed=".1" className="w-full bg-[#CDEA68] h-[200vh] relative rounded-tl-[1.5vw] rounded-tr-[1.5vw]">
      <div className='text-center font-["founders"] leading-36 text-[12rem] py-25'>
        <h1>READY</h1>
        <h1>TO START</h1>
        <h1>THE PROJECT?</h1>
      </div>
      <div className="flex gap-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-10">
        <div className="h-[20vw] w-[20vw] rounded-full bg-white flex items-center justify-center">
          <div className="relative h-2/3 w-2/3 rounded-full bg-black">
            <div
              style={{
                transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
              }}
              className='line absolute top-1/2 left-1/2 -translate-x-["50%"] -translate-y-["50%"] w-full'
            >
              <div className="h-[2vw] w-[2vw] rounded-full bg-white"></div>
            </div>
          </div>
        </div>
        <div className="h-[20vw] w-[20vw] rounded-full bg-white flex items-center justify-center">
          <div className="h-2/3 w-2/3 rounded-full bg-black relative">
            <div
              style={{
                transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
              }}
              className='line absolute top-1/2 left-1/2 -translate-x-["50%"] -translate-y-["50%"] w-full'
            >
              <div className="h-[2vw] w-[2vw] rounded-full bg-white"></div>
            </div>
          </div>
        </div>
      </div>
      <div className=" flex flex-col items-center justify-center gap-3 absolute top-[73%] left-1/2 -translate-x-[50%] -translate-y-0">
        <button className="py-5 px-12 bg-black text-white rounded-full font-['neue'] text-[1.4rem]">START THE PROJECT</button>
        <h3 className="font-['neue'] text-[1.3rem]">OR</h3>
        <button className="py-5 px-12 bg-black text-white rounded-full font-['neue'] text-[1.4rem]">HELLO@OCHI.DESIGN</button>
      </div>
      <div className="h-[150vh] w-full bg-[#CDEA68]"></div>
    </div>
  );
};

export default Ready;

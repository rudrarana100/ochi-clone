import React, { useEffect, useState } from 'react'

const Eyes = () => {

    const [rotate, setRotate] = useState(0)

    useEffect(() => {
        window.addEventListener('mousemove', (e) => {
            let mouseX = e.clientX;
            let mouseY = e.clientY;

            let deltaX = mouseX - window.innerWidth / 2;
            let deltaY = mouseY - window.innerHeight / 2;

            var angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI)
            setRotate(angle - 180)
        })
    },[])

    return (
        <div className='eyes w-full h-screen overflow-hidden'>
            <div data-scroll data-scroll-section data-scroll-speed="-.6" className='relative w-full h-full bg-cover bg-center bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg")]'>
                <div className='flex gap-10 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]'>
                    <div className='h-[20vw] w-[20vw] rounded-full bg-white flex items-center justify-center'>
                        <div className='relative h-2/3 w-2/3 rounded-full bg-black'>
                            <div style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }} className='line absolute top-1/2 left-1/2 -translate-x-["50%"] -translate-y-["50%"] w-full'>
                                <div className='h-[2vw] w-[2vw] rounded-full bg-white'></div>
                            </div>
                        </div>
                    </div>
                    <div className='h-[20vw] w-[20vw] rounded-full bg-white flex items-center justify-center'>
                        <div className='h-2/3 w-2/3 rounded-full bg-black relative'>
                            <div style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }} className='line absolute top-1/2 left-1/2 -translate-x-["50%"] -translate-y-["50%"] w-full'>
                                <div className='h-[2vw] w-[2vw] rounded-full bg-white'></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Eyes

import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";

const TextReveal = ({ text, isVisible }) => {
  const letters = text.split("");

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key="animated-text"
          className="inline-block"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={{
            visible: { transition: { staggerChildren: 0.03 } },
            hidden: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
          }}
        >
          {letters.map((char, i) =>
            char === " " ? (
              <span key={i} className="inline-block w-[0.5ch]"></span>
            ) : (
              <motion.span
                key={i}
                className="inline-block"
                variants={{
                  visible: { y: 0, opacity: 1 },
                  hidden: { y: "100%", opacity: 0 },
                }}
                transition={{
                  ease: [0.22, 1, 0.36, 1],
                  duration: 0.6,
                }}
              >
                {char}
              </motion.span>
            )
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Featured = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="w-full py-10 bg-[#f1f1f1]">
      <div className="w-full px-10 border-b border-zinc-400 pb-10">
        <h1 className='text-[4.3vw] font-["neue"] text-black'>
          Featured projects
        </h1>
      </div>

      <div className="px-10">
        <div className="flex gap-5 mt-20">
          {/* Card 1 */}
          <div
            onMouseEnter={() => setHoveredIndex(0)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="relative w-1/2 h-[80vh]"
          >
            <h1 className='absolute z-10 font-["founders"] text-[8rem] text-[#CDEA68] leading-none whitespace-nowrap left-full -translate-x-1/2 top-1/2 -translate-y-1/2 pointer-events-none'>
              <TextReveal text="SALIENCE LABS" isVisible={hoveredIndex === 0} />
            </h1>
            <div className="w-full h-full bg-green-600 rounded-[1rem] overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png"
                alt=""
              />
            </div>
          </div>

          {/* Card 2 */}
          <div
            onMouseEnter={() => setHoveredIndex(1)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="relative w-1/2 h-[80vh]"
          >
            <h1 className='absolute z-10 font-["founders"] text-[8rem] text-[#CDEA68] leading-none whitespace-nowrap right-full translate-x-1/2 top-1/2 -translate-y-1/2 pointer-events-none'>
              <TextReveal text="CARDBOARD SPACESHIP" isVisible={hoveredIndex === 1} />
            </h1>
            <div className="w-full h-full bg-green-600 rounded-[1rem] overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src="https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-1326x1101.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Featured;

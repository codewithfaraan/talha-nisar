import { motion } from 'motion/react';

import React from 'react';

function Marquee() {
  return (
    <div className='overflow-hidden bg-[#222]'>
      <div data-scroll data-scroll-section data-scroll-speed="-.1" className='w-full py-10 sm:py-20 rounded-tl-3xl rounded-tr-3xl  bg-[#333]'> 
          <div  className='text text-white border-t-2 border-b-2  border-zinc-300 flex  overflow-hidden whitespace-nowrap'>
              <motion.h1 initial={{x: 0}}
              animate={{x: "-100%"}} 
              transition={{ease: "linear", duration: 10, repeat: Infinity}} 
              className='text-[25vh] sm:text-[22vw] leading-none font-[founder2] font-semibold uppercase mb-[1vw] pr-20'>
                  Story. Structure. Rhythm.
              </motion.h1>
              <motion.h1 initial={{x: 0}}
              animate={{x: "-100%"}} 
              transition={{ease: "linear", duration: 10, repeat: Infinity}} 
              className='text-[25vh] sm:text-[22vw] leading-none font-[founder2] font-semibold uppercase mb-[1vw] pr-20'>
                  Story. Structure. Rhythm.
              </motion.h1>
          </div>
      </div>
    </div>
  );
};

export default Marquee;
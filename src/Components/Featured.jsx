import { motion, useAnimation } from 'motion/react';
import React, { useState } from 'react';
import Video1 from "../assets/Video1.mp4"
import Video2 from "../assets/Video2.mp4"

function Featured() {
  const cards = [useAnimation(), useAnimation()];

  const handleHover = (index) => {
    cards[index].start({y: "0"})
  }
  const handleHoverEnd = (index) => {
    cards[index].start({y: "100%"})
  }
  return (
    <div className='w-full py-20 bg-[#222] text-white'>
      <div className='w-full px-1 sm:px-20 border-b-[1px] border-zinc-700 pb-20'>
        <h1 className='text-[10vw] ml-2 sm:text-7xl font-[neue1] tracking-tight'>Featured projects</h1>
        <div className='px-4'>
          <div className="cards flex mt-10 gap-5 sm:gap-10 w-full">
              <motion.div 
            onHoverStart={() => handleHover(0)} 
            onHoverEnd={() => handleHoverEnd(0)} 
            className="cardcontainer relative w-1/2 h-[45vh] sm:h-[75vh]">
                <h1 
                  className='absolute flex font-[neue2] overflow-hidden text-6xl leading-none tracking-tighter right-0   translate-x-1/2 top-1/2 -translate-y-1/2 z-[2]  text-[#CDEA68]'>{"VICE".split("").map ((item,index) => <motion.span key={index} initial={{y: "100%"}} animate={cards[0]} transition={{ease: [0.22, 1, 0.36, 1], delay: index*.03}} className='inline-block'>{item}</motion.span>)}
                </h1>
              <div className='card w-full h-full rounded-xl overflow-hidden'>
                <video autoPlay loop muted className='w-full h-full object-cover object-center' src={Video1} alt=""></video>                
              </div>
            </motion.div>
            <motion.div
            onHoverStart={() => handleHover(1)} 
            onHoverEnd={() => handleHoverEnd(1)}
            className="cardcontainer relative w-1/2 h-[45vh] sm:h-[75vh] z-[1]">
              <div className='w-full h-full rounded-xl overflow-hidden'>
                <h1 className='absolute flex overflow-hidden font-[neue2] text-6xl leading-none tracking-tighter right-full translate-x-1/2 top-1/2 -translate-y-1/2 text-[#CDEA68]'>{"FYDE".split("").map((item,index) => <motion.span key={index} initial={{y: "100%"}} animate={cards[1]} transition={{ease: [0.22, 1, 0.36, 1], delay: index*.03}} className='inline-block'>{item}</motion.span>)}</h1>
                 <video autoPlay loop muted className='w-full h-full object-cover object-center' src={Video2} alt=""></video>    
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Featured;
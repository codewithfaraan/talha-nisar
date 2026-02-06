import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TalhaNisarPic1 from '../Assets/TalhaNisarPic1.jpeg';

function About() {
  const [showMore, setShowMore] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className='w-full p-6 sm:p-20 bg-[#222] rounded-tl-3xl rounded-tr-3xl text-white'>
      <h1 className='font-[neue2] text-[6vw] sm:text-[4vw] leading-6 sm:leading-[4.5vw] tracking-tight'>
        Talha Nisar is a freelance video editor collaborating with agencies and brands on promotional and digital content. His work emphasizes clean storytelling, efficient workflows, and audience focused pacing.
      </h1>

      <div className='w-full flex gap-5 pt-5 sm:pt-10 border-t-[1px] mt-20 border-[#666]'>
        <div className='w-1/2'>
          <h1 className='text-[5.1vw] sm:text-7xl'>More About Me:</h1>
          
          <motion.button
            onClick={() => setShowMore(prev => !prev)}
            className='px-4.5 py-3 sm:px-10 sm:py-6 mt-10 bg-zinc-900 rounded-full text-white flex sm:gap-10 gap-3 items-center uppercase relative overflow-hidden cursor-pointer'
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
          >
            Read More
            <motion.div
              className='w-1 h-1 sm:w-2 sm:h-2 bg-zinc-100 rounded-full'
              animate={{ scale: isHovered ? 4 : 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            />
          </motion.button>

          <AnimatePresence>
            {showMore && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
                className='sm:mt-8 mt-5 text-[3vw] leading-4 sm:text-lg sm:leading-relaxed'
              >
                Talha Nisar is a freelance video editor specializing in promotional, branded, and digital content. He works with agencies and brands to deliver clean, engaging edits designed for modern platforms.
                Known for efficient workflows and disciplined storytelling, Talha balances creative intent with clarity,    consistency, and turnaround while building toward long form and cinematic projects.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className='sm:w-1/2 w-[50vw] h-[58vh] sm:h-[70vh] rounded-3xl overflow-hidden'>
          <motion.img
            src={TalhaNisarPic1}
            alt=""
            className='w-full h-full object-cover'
            animate={{ scale: showMore ? 0.95 : 1, borderRadius: showMore ? '28px' : '24px' }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </div>
  );
}

export default About;

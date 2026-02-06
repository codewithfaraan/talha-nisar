import React from 'react';

function Footer() {
  return (
    <div className='flex gap-5 w-full h-screen bg-[#222] text-white p-20 font-[founder1]'>
        <div className='w-1/2 h-full flex flex-col justify-between'>
            <div className='Heading'>
                <h1 className='sm:text-[8vw] text-[9vw] font-semibold uppercase leading-none -mb-2 sm:-mb-10'>Eye-</h1>
                <h1 className='sm:text-[8vw] text-[9vw] font-semibold uppercase leading-none -mb-2 sm:-mb-10'>Opening</h1>
            </div>
            <h1 className='uppercase sm:text-[4vw] text-[6vw]'>Talha Nisar</h1>
        </div>
        <div className='w-1/2'>
            <h1 className='sm:text-[8vw] text-[5vw] font-semibold uppercase leading-none ml-5 -mb-10'>
                Presentations
            </h1>
            <div className='dets font-[neue1] ml-5 mt-15 sm:mt-20'>
                    <a className='block text-xl font-light sm:text-[2vw] text-[4vw]' href="#">Facebook</a>
                    <a className='block text-xl font-light sm:text-[2vw] text-[4vw]' href="#">Instagram</a>
                    <a className='block text-xl font-light sm:text-[2vw] text-[4vw]' href="#">X</a>
            </div>
        </div>
    </div>
  );
};

export default Footer;
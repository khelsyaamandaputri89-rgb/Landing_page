import React, { useState } from 'react'
import BgImage from '../../assets/bg-5.png' 
import CakeMain from '../../assets/ice-main.png'
import {motion} from 'motion/react'
import Navbar from '../Navbar/Navbar.jsx'

const bgImage = {
    backgroundImage: `url(${BgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
};

const Hero = () => {
  return (
   <>
    <main style= {bgImage}>
    <section id="home" className='relative min-h-[750px] w-full'>
        <div className='container mx-auto'>
            {/* Navbar section */}
            {/* Hero section */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center min-h-[850px]'>
            {/* text content section */}
            <div className='text-white mt-[100px] md:mt-0 p-4 space-y-24'>
                <motion.h1 
                initial={{ opacity: 0, y: -100}}
                animate={{ opacity: 1, y: 0}}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 1,
                }}
                className='text-7xl font-bold leading-tight ml-14'>
                    Pink Ice Cream
                </motion.h1>
                <motion.div
                initial={{ opacity: 0, y: 100}}
                animate={{ opacity: 1, y: 0}}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 1.2,
                }}
                 className='relative'>
                    <div className='relative z-10 space-y-4'>
                        <h1 className='text-2xl'>Pink Livestyle Lovers</h1>
                        <h1 className='text-sm opacity-55 leading-loose'>
                            Lorem ipsum dolor sit amet consectetur, 
                            adipisicing elit. Iusto fugiat laborum tempora 
                            vitae possimus. Doloremque nemo enim itaque, 
                            soluta necessitatibus mollitia eveniet, illo
                             provident aliquid distinctio sunt laboriosam, 
                             deleniti eos?
                        </h1>
                    </div>
                    <div className='absolute top-6 -left-10 w-[250px] h-[190px] bg-pink-300/25'>
                    </div>
                </motion.div>
            </div>
            {/* hero image section */}
            <div className='relative'>
                <motion.img
                initial={{ opacity: 0, scale: 0}}
                animate={{ opacity: 1, scale: 1}}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.4,
                }}
                 src={CakeMain}
                 alt="" 
                 className='relative z-40 h-[400px] md:h-[700px] img-shadow'/>
                 {/* big text section */}
                 <motion.div
                 initial={{ opacity: 0, x: -100}}
                animate={{ opacity: 1, x: 0}}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.8,
                }}
                  className='absolute top-5 left-[300px] z-[1]'>
                 <h1 className='text-[100px] scale-130 font-bold text-pink-300 leading-none'>
                   Pink Ice Cream</h1>
                 </motion.div>
            </div>
            {/* third div section */}
            <div className='text-white mt-[100px] md:mt-0 p-4 space-y-24'>
                <h1 className='opacity-0 text-7xl font-bold leading-tight ml-12'>
                    Pink Ice Cream
                </h1>
                <motion.div
                initial={{ opacity: 0, y: 100}}
                animate={{ opacity: 1, y: 0}}
                transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 1.2,
                }}
                 className='relative'>
                    <div className='relative z-10 space-y-4'>
                        <h1 className='text-2xl'>Beseller Ice Cream </h1>
                        <h1 className='text-sm opacity-55 leading-loose'>
                            Lorem ipsum dolor sit amet consectetur, 
                            adipisicing elit. Iusto fugiat laborum tempora 
                            vitae possimus. Doloremque nemo enim itaque, 
                            soluta necessitatibus mollitia eveniet, illo
                             provident aliquid distinctio sunt laboriosam, 
                             deleniti eos?
                        </h1>
                    </div>
                    <div className='absolute top-6 -right-10 w-[250px] h-[190px] bg-pink-300'>
                    </div>
                </motion.div>
            </div>
        </div>
        </div>
    </section>
  </main>
   </>
  )
}

export default Hero
import React from 'react'
import WorldMap from '../../assets/world-map.png'
import {motion} from 'motion/react'

const Buy = () => {
  return (
    <div className='my-36'>
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-8 place-items-center'>
          {/* form section */}
            <div className='space-y-8 mx-12'>
              <motion.h1
              initial={{opacity: 0, y: 100}}
              whileInView={{opacity: 1, y: 0}}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.2
              }}
              className='text-4xl font-bold text-pink-500 font-serif'>Buy Our Ice Cream in Form Anywhere</motion.h1>
              <motion.div
              initial={{opacity: 0, y: 100}}
              whileInView={{opacity: 1, y: 0}}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.4
              }}
              className='flex items-center gap-4'>
                <input 
                type="text" 
                placeholder='Name' 
                className='input-style w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-400'/>
                <input 
                type="email" 
                placeholder='Email' 
                className='input-style w-full lg:w-[150px] border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-400'/>
              </motion.div>
              <motion.div
              initial={{opacity: 0, y: 100}}
              whileInView={{opacity: 1, y: 0}}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.6
              }}
              className='flex items-center gap-4'>
                <input 
                type="text" 
                placeholder='Country' 
                className='input-style w-full  lg:w-[180px] border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-400'/>
                <input 
                type="text" 
                placeholder='Zipcode' 
                className='input-style w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-400'/>
              </motion.div>
              <motion.button
              initial={{opacity: 0, y: 100}}
              whileInView={{opacity: 1, y: 0}}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.8
              }}
              className='px-4 py-2 border-[1px] border-gray-300 rounded-md hover:bg-pink-300 duration-200 w-full bg-pink-400 text-white'>Buy Now</motion.button>
            </div>
          {/* world map section */}
          <div className='col-span-2'>
            <motion.img
            initial={{opacity: 0, scale: 0.5}}
            whileInView={{opacity: 1, scale: 1}}
            transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 1
              }}
            src={WorldMap} 
            alt="" 
            className='w-full sm:w-[500px] mx-auto'/>
          </div>
        </div>
    </div>
  )
}

export default Buy

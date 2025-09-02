import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import {AnimatePresence, motion} from 'motion/react'

const Menu = ({open}) => {
  return (
  <AnimatePresence mode='wait'>
    {open && (
            <motion.div
            key='drawer'
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3 }}
            className='fixed top-15 right-0 w-65 h-full z-10'>
                <div className='text-xl font-semibold uppercase bg-pink-300/50 text-pink-500 py-10 m-6 rounded-3xl'>
                    <ul className='flex flex-col justify-center items-center gap-10'>
                        <li className="hover:text-pink-100 hover:underline">Home</li>
                        <li className="hover:text-pink-100 hover:underline">Menu</li>
                        <li className="hover:text-pink-100 hover:underline">Buy</li>
                        <li className="hover:text-pink-100 hover:underline">Contact</li>
                    </ul>
                </div>
            </motion.div>
        )
    }
  </AnimatePresence>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <>
    <nav className="fixed w-full top-0 shadow-md">
      <div className="text-pink-200 mx-auto flex items-center justify-between p-4">
        <motion.h1
        initial={{ opacity: 0, y: -100}}
        animate={{ opacity: 1, y: 0}}
        transition={{
            type: "spring",
            stiffness: 100,
            damping: 10,
            delay: 1.2,
         }}
        className="text-3xl font-bold">Ice<span className="text-pink-600">Cream</span></motion.h1>

        <motion.ul
        initial={{ opacity: 0, y: -100}}
        animate={{ opacity: 1, y: 0}}
        transition={{
            type: "spring",
            stiffness: 100,
            damping: 10,
            delay: 1.5,
        }}
        className="text-pink-600 hidden md:flex space-x-6 text-lg font-medium mx-5">
          <li><a href="#home" className="hover:text-pink-400">Home</a></li>
          <li><a href="#menu" className="hover:text-pink-400">Menu</a></li>
          <li><a href="#about" className="hover:text-pink-400">Buy</a></li>
          <li><a href="#contact" className="hover:text-pink-400">Contact</a></li>
        </motion.ul>
      <div className='md:hidden' onClick={() => setOpen(!open)}>
        <GiHamburgerMenu className='text-3xl text-pink-600 mx-5'/>
      </div>
      </div>
      </nav>
      <Menu open={open} />
      </>
  )
    }

export default Navbar;
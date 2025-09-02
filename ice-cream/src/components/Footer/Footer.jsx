import React from 'react'
import {
    FaFacebook,
    FaGoogle,
    FaInstagram,
    FaPhone,
    FaTelegram
} from 'react-icons/fa'
import {FaMapLocation} from 'react-icons/fa6'
import CreditCard from '../../assets/credit-cards.webp'
import {motion} from 'motion/react'

const Footer = () => {
  return (
    <div className='bg-gradient-to-r from-pink-300 to-pink-400 pt-12 pb-8'>
        <div className='container mx-auto'>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-32 text-white '>
                {/* company detail section */}
                <motion.div
                    initial={{opacity: 0, y: 100}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{
                        type: "spring",
                        stiffness: 100,
                        delay: 0.2,
                        duration: 0.6
                    }}   
                className='space-y-6 pl-8'>
                    <h1 className='text-3xl font-bold uppercase'>Coders Shop</h1>
                    <p className='text-sm max-w-[300]'>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                        Facilis neque corporis, inventore accusamus magni adipisci 
                        nobis voluptates ullam reprehenderit dolor consectetur magnam .
                    </p>
                    <div>
                        <p>
                            <FaPhone />
                            +62 823-2206-2318
                        </p>
                        <p>
                            {" "}
                            <FaMapLocation />
                            Kpg. Cihasem Ds. PasirPanjang Kec. Salem Kab. Brebes Jawa Tengah
                        </p>
                    </div>
                </motion.div>
                {/* footer links section */}
                <motion.div
                    initial={{opacity: 0, y: 100}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{
                        type: "spring",
                        stiffness: 100,
                        delay: 0.4,
                        duration: 0.6
                    }}    
                className='space-y-9 pl-8'>
                    <h1 className='text-3xl font-bold'>Quick Link</h1>
                    <div className='grid grid-cols-2 gap-3'>
                    <div>
                        <ul className='space-y-2'>
                            <li>Home</li>
                            <li>About</li>
                            <li>Contact Us</li>
                            <li>Privacy Police</li>
                        </ul>
                    </div>
                    <div>
                        <ul className='space-y-2'>
                            <li>Home</li>
                            <li>About</li>
                            <li>Contact Us</li>
                            <li>Privacy Police</li>
                        </ul>
                    </div>
                    </div>
                    </motion.div>
                {/* social links section */}
                <motion.div
                initial={{opacity: 0, y: 100}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{
                        type: "spring",
                        stiffness: 100,
                        delay: 0.6,
                        duration: 0.6
                    }}    
                className='space-y-6 pl-8'>
                    <h1 className='text-3xl font-bold'>Follow us</h1>
                    <div className='flex gap-3 items-center'>
                        <FaFacebook  className='text-3xl hover:scale-105 duration-300'/>
                        <FaInstagram className='text-3xl hover:scale-105 duration-300'/>
                        <FaTelegram className='text-3xl hover:scale-105 duration-300'/>
                        <FaGoogle className='text-3xl hover:scale-105 duration-300'/>
                    </div>
                    <div>
                        <h1 className='text-xl font-semibold mb-2'>Payment Method</h1>
                        <img src={CreditCard} alt='credit-cards.webp' className='w-[180px]'/>
                    </div>
                </motion.div>
            </div>
            <motion.p
                   initial={{opacity: 0, y: 100}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{
                        type: "spring",
                        stiffness: 100,
                        delay: 0.6,
                        duration: 0.6
                    }}    
            className='text-white text-center mt-8 pt-8 border-t-2'>
                Copyrught &copy; 20204 Company Khelsya. All rights reserved.
            </motion.p>
        </div>
    </div>
  )
}

export default Footer
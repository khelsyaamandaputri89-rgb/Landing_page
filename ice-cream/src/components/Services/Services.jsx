import React from 'react'
import {motion} from 'motion/react'
import IceCream1 from '../../assets/ice1.png'
import IceCream2 from '../../assets/ice2.png'
import IceCream3 from '../../assets/ice3.png'

const ServicesData = [
  {
    id: 1,
    image : IceCream1,
    title: "Strawberry cone Ice",
    subtitle: "Lorem, ipsum dolor sit amet consectetur "
  },
  {
    id: 2,
    image : IceCream2,
    title: "Strawberry cup Ice",
    subtitle: "Lorem, ipsum dolor sit amet consectetur "
  },
  {
    id: 3,
    image : IceCream3,
    title: "Strawberry premium Ice",
    subtitle: "Lorem, ipsum dolor sit amet consectetur "
  },
]

const cardVariants = {
  hidden: {opacity: 0, y: 20},
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 150,
      damping: 10,
      ease: 'easeInOut',
    }
  }
}

const containerVariants = {
  hidden: {opacity: 1},
  visible: {
    opacity: 1,
    transition: {
      delay: 0.6,
      staggerChildren: 0.4,
    }
  }
}
  
const Services = () => {
  return (
    <div className='my-16 space-y-4'>
      {/* header section */}
        <div className='text-center max-w-lg mx-auto space-y-2'>
            <motion.h1
            initial={{ opacity: 0, y: 100}}
                whileInView={{ opacity: 1, y: 0}}
                transition={{
                    type: "spring",
                    stiffness: 150,
                    damping: 10,
                    delay: 0.2,
                }}
            className='text-3xl font-bold text-pink-300'>
                <span className='text-pink-300'>Frize and</span>  <span className='text-pink-400'> Creamy Ice</span>
            </motion.h1>
            <motion.p
             initial={{ opacity: 0, scale: 0.5}}
                whileInView={{ opacity: 1, scale: 1}}
                transition={{
                    type: "spring",
                    stiffness: 150,
                    damping: 10,
                    delay: 0.6
                }}
             className='text-sm opacity-50'> 
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo laboriosam deleniti,
               nisi molestias aspernatur non ipsum! Rem, blanditiis expedita autem fuga eos aut 
               dolorem voluptatibus sint, consectetur, dignissimos voluptatum commodi.
            </motion.p>
        </div>
        {/* card section */}
        <motion.div
        variants={containerVariants}
        initial='hidden'
        whileInView={'visible'}
        viewport={{amount: 0.2}}
        className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
          {ServicesData.map((service) => (
            <motion.div
            variants={cardVariants} 
            className='text-center p-4 space-y-6'>
              <img 
              src={service.image} 
              alt=''
              className='img-shadow2 max-w-[200px] mx-auto hover:scale-110 duration-300 cursor-pointer h-auto' />
              <div className='space-y-2'>
                 <h1 className='text-2xl font-bold text-pink-400'>{service.title}</h1>
                 <p className='text-pink-600' >{service.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
    </div>
  )
}

export default Services
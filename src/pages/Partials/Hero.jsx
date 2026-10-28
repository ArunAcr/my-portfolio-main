import { profile } from '@assets/index'
import React from 'react'
import { profileInfo } from 'src/constants/data'
import { easeInOut, motion } from 'framer-motion'
import { leftVariants, rightVariants } from 'src/constants/variants'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const Hero = () => {
    return (
        <section className='relative'>
            <motion.div
                initial="offscreen"
                whileInView="onscreen"
                variants={rightVariants}
                className='text-center p-10'>
                <h1 className='text-5xl font-bold py-2 text-gradient italic'>{profileInfo.name}</h1>
                <h3 className='text-2xl py-2 text-white'>{profileInfo.des}</h3>
                <p className='py-5 leading-8 text-dimwhite w-3/4 md:w-2/4 mx-auto'>{profileInfo.para}</p>
            </motion.div>

            <motion.div
                initial="offscreen"
                whileInView="onscreen"
                variants={rightVariants}
                className='relative bg-blue-gradient rounded-full w-80 h-80 z-20 mx-auto overflow-hidden mb-20'>
                <img src={profile} alt="profileImage" title='profileImage' />
            </motion.div>


            <motion.div
                initial="offscreen"
                whileInView="onscreen"
                variants={leftVariants}
                className='flex items-center flex-col justify-center md:justify-start gap-6 md:mt-24 mb-10 absolute top-2/4 left-4 -translate-y-2/4 '>
                <div className='w-[1px] h-20 bg-white'></div>
                <span className='cursor-pointer text-2xl'>
                <a href='https://github.com/ArunAcr' target='_blank' className='cursor-pointer text-2xl'><FaGithub color='white' /></a></span>
                <a href='https://www.linkedin.com/in/arun-kumar-b3a2741a1/' target='_blank' className='cursor-pointer text-2xl'><FaLinkedin color='white' /></a>
            </motion.div>
        </section>
    )
}

export default Hero

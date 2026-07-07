import React from 'react'
import { motion } from 'framer-motion'
import { styles } from 'src/style'
import { desVariants, tagVariants, titleVariants } from 'src/constants/variants'
import { profileInfo } from 'src/constants/data'

const ContactUs = () => {
    return (
        <footer className='w-full flex justify-between items-center flex-col pt-6 border-t-[2px] border-t-[#3f3e45]'>
            <motion.h2
                initial="offscreen"
                whileInView="onscreen"
                variants={desVariants}
                className={`text-center ${styles.heading2} mb-10`}>Get in Touch</motion.h2>

            <motion.p
                initial="offscreen"
                whileInView="onscreen"
                variants={tagVariants}
                className={`text-center text-white mb-4 font-semibold`}>{profileInfo.address}</motion.p>
                <motion.a
                initial="offscreen"
                whileInView="onscreen"
                variants={tagVariants}
                className={`text-center text-white mb-4 font-semibold`}>{profileInfo.phone}</motion.a>
                <motion.a
                initial="offscreen"
                whileInView="onscreen"
                variants={tagVariants}
                href={`emailto:${profileInfo.email}`}
                target='_blank'
                className={`text-center text-white mb-20 font-semibold cursor-pointer underline`}>{profileInfo.email}</motion.a>
        </footer>
    )
}

export default ContactUs

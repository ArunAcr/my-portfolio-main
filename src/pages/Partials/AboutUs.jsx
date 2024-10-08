import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { desVariants, rightVariants, titleVariants } from 'src/constants/variants'
import { layout, styles } from 'src/style'
import { profile } from '@assets/index'
import { profileInfo } from 'src/constants/data'

const AboutUs = () => {

    const ref = useRef(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end end']
    })

    const scale = useTransform(scrollYProgress,[0,1],[.6,1])

    return (
        <section className={layout.sectionReverse}>
            <motion.div style={{scale}} ref={ref} className={`${layout.sectionImgReverse} relative z-20 `}>
                <img src={profile} alt="aboutme-image" title='aboutme-image' className='w-[100%] h-[100%] relative z-20 ' />
                {/* Gradient */}
                <div className="absolute z-[3] -left-1/2 top-0 w-[50%] h-[50%] rounded-full white__gradient"></div>
                <div className="absolute z-[0] -left-1/2 bottom-0 w-[50%] h-[50%] rounded-full pink__gradient"></div>
                {/* Gradient */}
            </motion.div>

            <div className={layout.sectionInfo}>
                <motion.h2
                initial="offscreen"
                whileInView="onscreen"
                variants={titleVariants}
                className={styles.heading2}>About Me</motion.h2>
                <motion.p
                initial="offscreen"
                whileInView="onscreen"
                variants={desVariants}
                className={`${styles.paragraph} max-w-[475px] mt-5 text-justify`}>{profileInfo.aboutme}</motion.p>
            </div>
        </section>
    )
}

export default AboutUs

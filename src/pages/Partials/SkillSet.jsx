import React from 'react'
import { desVariants, rightVariants } from 'src/constants/variants'
import { styles } from 'src/style'
import { motion } from 'framer-motion'
import { mySkills } from 'src/constants/SkillData'
import { useCursor } from '@context/CustomCursorContext'

const SkillSet = () => {

    const { type, setType } = useCursor();

    return (
        <section className='py-20'>
            <motion.h2
                initial="offscreen"
                whileInView="onscreen"
                variants={rightVariants}
                className={`text-center ${styles.heading2} mb-10`}>Technologies</motion.h2>

            <motion.div
                initial="offscreen"
                whileInView="onscreen"
                variants={desVariants}
            className='flex flex-wrap gap-8 items-center justify-center'>
                {
                    mySkills.map((item) => (
                        <div
                            key={item.key}
                            className={`${styles.flexCenter} w-[100px] h-[100px] bg-blue-gradient rounded-full p-[4px] z-20 cursor-pointer hover:-translate-y-4 transition-transform duration-500`}>
                            <div className={`${styles.flexCenter} bg-primary w-[100%] h-[100%] rounded-full hover:bg-blue-gradient`}>
                                <img src={item.icon} alt={item.name} title={item.name} className='w-[60px] h-[60px]' />
                            </div>
                        </div>
                    ))
                }
            </motion.div>
        </section>
    )
}

export default SkillSet

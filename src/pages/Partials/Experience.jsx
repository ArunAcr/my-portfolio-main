import React from 'react'
import { motion } from 'framer-motion'
import { leftVariants, rightVariants, titleVariants } from 'src/constants/variants'
import { styles } from 'src/style'
import { exp } from 'src/constants/data'

const Experience = () => {
    return (
        <section className='py-20'>
            <motion.h2
                initial="offscreen"
                whileInView="onscreen"
                variants={titleVariants}
                className={`text-center ${styles.heading2} mb-20`}>Experience</motion.h2>

            {
                exp.map((item) => (
                    <div key={item.key} className='mb-8 flex flex-wrap lg:justify-center gap-3'>
                        <motion.div
                            initial="offscreen"
                            whileInView="onscreen"
                            variants={rightVariants}
                            className="w-full md:w-1/4">
                            <h5 className='mb-2 text-lg text-neutral-400'>{item.year}</h5>
                        </motion.div>

                        <motion.div
                            initial="offscreen"
                            whileInView="onscreen"
                            variants={leftVariants}
                            className="w-full max-w-xl md:w-3/4">
                            <h6 className='mb-2 font-semibold text-lg text-white'>{item.role} - {" "}
                                <span className='text-base'>{item.company}</span>
                            </h6>

                            <ul className='mb-4'>
                                {
                                   item.des.map((des, i) => (
                                    <li key={i} className='mr-2 text-neutral-400 px-2 py-1 text-sm font-medium'>&#8709;&nbsp; {des}</li>
                                )) 
                                }
                            </ul>
                            {
                                item.tech.map((tech, i) => (
                                    <span key={i} className='mr-1 mt-4 rounded bg-neutral-800 px-2 py-1 text-sm font-medium text-purple-500'>{tech}</span>
                                ))
                            }
                        </motion.div>
                    </div>
                ))
            }

        </section>
    )
}

export default Experience

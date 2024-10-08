import React from 'react'
import { motion } from 'framer-motion'
import { titleVariants } from 'src/constants/variants'

const ProjectCard = ({ name, img, des, tech }) => {
    return (
        <motion.div
            initial="offscreen"
            whileInView="onscreen"
            variants={titleVariants}
            className='flex justify-between flex-col px-8 py-8 rounded-[20px] max-w-[375px] sm:mr-5 mr-0 my-5 project-card relative z-20'>
            <div>
                <img src={img} alt={name} title={name} />
            </div>

            <div className="flex flex-1 flex-col justify-start mt-3">
                <h3 className='text-[18px] font-semibold text-gradient'>{name}</h3>
                <p className='mt-3 font-poppins font-normal text-[14px] leading-[26px] text-white text-justify'>{des}</p>

                <div className='flex flex-wrap'>
                    {
                        tech.map((tech, i) => (
                            <span key={i} className='mr-2 mt-4 rounded bg-neutral-800 px-2 py-1 text-sm font-medium text-purple-500'>{tech}</span>
                        ))
                    }
                </div>
            </div>
        </motion.div>
    )
}

export default ProjectCard

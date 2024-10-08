import React from 'react'
import { motion } from 'framer-motion'
import { desVariants, leftVariants, rightVariants, titleVariants } from 'src/constants/variants'
import { styles } from 'src/style'
import { exp } from 'src/constants/data'
import { projects } from 'src/constants/ProjectData'
import ProjectCard from '@components/ProjectCard'

const Projects = () => {
    return (
        <section className='py-20'>
            <motion.h2
                initial="offscreen"
                whileInView="onscreen"
                variants={desVariants}
                className={`text-center ${styles.heading2} mb-20`}>Projects</motion.h2>

            <div className='flex flex-wrap justify-center w-full project-container relative z-20'>
                {
                    projects.map((item) => <ProjectCard key={item.key} {...item} />)
                }
            </div>
        </section>
    )
}

export default Projects

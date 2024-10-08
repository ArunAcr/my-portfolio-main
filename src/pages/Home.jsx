import { profile } from '@assets/index'
import React from 'react'
import { mySkills } from 'src/constants/SkillData'
import Navbar from '@pages/Partials/Navbar'
import { styles } from 'src/style'
import Hero from './Partials/Hero'
import AboutUs from './Partials/AboutUs'
import SkillSet from './Partials/SkillSet'
import Experience from './Partials/Experience'
import Projects from './Partials/Projects'
import ContactUs from './Partials/ContactUs'

const Home = () => {
  return (
    <main className="bg-black w-full overflow-hidden">

      {/* NavBar  */}
      <div className={`${styles.paddingX}`}>
        <div className={`${styles.boxWidth}`}>
          <Navbar />
        </div>
      </div>

      {/* Hero */}
      <div className={`bg-black ${styles.flexStart}`}>
        <div className={`${styles.boxWidth}`}>
          <Hero />
        </div>
      </div>

      {/* About Us  */}
      <div className={`bg-primary ${styles.paddingX} ${styles.flexCenter}`}>
        <div className={`${styles.boxWidth}`}>
          <AboutUs />
        </div>
      </div>

      {/* SkillSet  */}
      <div className={`bg-black ${styles.flexStart} ${styles.paddingX}`}>
        <div className={`${styles.boxWidth}`}>
          <SkillSet />
        </div>
      </div>

      {/* Experience  */}
      <div className={`bg-black ${styles.flexStart} ${styles.paddingX}`}>
        <div className={`${styles.boxWidth}`}>
          <Experience />
        </div>
      </div>

      {/* Projects  */}
      <div className={`bg-black ${styles.flexStart} ${styles.paddingX}`}>
        <div className={`${styles.boxWidth}`}>
          <Projects />
        </div>
      </div>

      {/* ContactUs  */}
      <div className={`bg-black ${styles.flexStart} ${styles.paddingX}`}>
        <div className={`${styles.boxWidth}`}>
          <ContactUs />
        </div>
      </div>
    </main>
  )
}

export default Home

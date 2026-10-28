import Button from '@components/Button'
import React from 'react'
import { styles } from 'src/style'

const Navbar = () => {
  return (
    <nav className="w-full flex py-6 justify-between items-center navbar">
        <h1 className='text-3xl italic text-white font-semibold'>AK</h1>
        <div className="flex justify-between items-center gap-4 lg:flex md:grid md:grid-cols-2 md:gap-4">
          <Button text="Resume"/>
          <a
                href="tel:+971 553663403"
                className={`py-2 px-6 bg-blue-gradient font-bold text-dimwhite rounded-[10px] outline-none ${styles} hover:text-black transition-colors duration-500`}>
               Contact
            </a>
        </div>
    </nav>
  )
}

export default Navbar

import { resume } from '@assets/index'
import React from 'react'

const Button = ({ styles, text }) => {

    return (
            <a
                href={resume}
                download="Arunkumar_CV_UAE"
                onClick={()=>console.log('cli')}
                className={`py-2 px-6 bg-blue-gradient font-bold text-dimwhite rounded-[10px] outline-none ${styles} hover:text-black transition-colors duration-500`}>
                {text}
            </a>
    )
}

export default Button

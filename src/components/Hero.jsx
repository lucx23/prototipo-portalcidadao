import React from 'react'
import Opcoes from './Opcoes.jsx'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <div className='flex flex-col gap-5 md:gap-20 justify-center items-center max-w-7xl mx-auto p-10'>
      <motion.h1 
      initial={{opacity: 0, y: -50}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.5}}
      className='text-3xl md:text-5xl font-bold text-center'>Seja bem-vindo(a) <br /> ao Portal do Cidadão!</motion.h1>

      <Opcoes />
    </div>
  )
}

export default Hero

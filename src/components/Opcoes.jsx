import React from 'react'
import { motion } from 'framer-motion'

const Opcoes = () => {
    const opcoes = [
        {titulo: 'Abrir um Chamado', caminho: '/forma-login'},
        {titulo: 'Entrar na minha conta', caminho: '/entrar'},
        {titulo: 'Acompanhar Chamado', caminho: '/acompanhar'},
        {titulo: 'Ajuda /\nSuporte', caminho: '/ajuda'},
    ]
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
            {opcoes.map((opcao, index) => (
                <motion.a 
                initial={{opacity: 0, y: 50}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.3, delay: index * .2}}
                key={index} href={opcao.caminho} className='bg-gray-400 p-10 rounded-lg shadow-md flex flex-col justify-center items-center transition-all duration-300 cursor-pointer text-lg md:text-2xl text-center hover:scale-105'>
                    {opcao.titulo}
                </motion.a>
            ))}
        </div>
    )
}

export default Opcoes

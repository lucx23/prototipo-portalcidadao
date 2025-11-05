import React, { useState } from 'react'
import {motion} from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleUser } from '@fortawesome/free-solid-svg-icons'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'

const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };
    return (
        <>
            <header className='bg-white p-4 h-25 flex justify-between md:justify-around items-center text-1xl md:text-2xl'>
                <h1 className='font-bold'><a href="/">Portal do Cidadão - Bento Fernandes/RN</a></h1>
                <nav className='hidden md:block'>
                    <ul className='flex gap-5 text-sm md:text-lg'>
                        <li className='p-3 cursor-pointer'><a href="/entrar"> <FontAwesomeIcon icon={faCircleUser} /> Entrar </a></li>
                        <li className='bg-gray-300 px-2 py-3 cursor-pointer rounded-full hover:bg-gray-200 transition-all duration-300'><a href="#" className='rounded'></a>Criar Conta</li>
                    </ul>
                </nav>

                <div>
                    <button className='md:hidden text-3xl cursor-pointer' onClick={() => toggleMenu()}>
                        <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
                    </button>
                </div>
            </header>
            {/* Menu Mobile */}
            <motion.nav 
            initial={{ opacity: 0}}
            animate={{ opacity: isMenuOpen ? 1 : 0, y: isMenuOpen ? 0 : -100}}
            transition={{ duration: 0.3 }}
            className={`${isMenuOpen ? 'block' : 'hidden'} flex justify-center pb-3`}>
                <ul className='flex gap-5 text-sm md:text-lg'>
                    <li className='p-3 cursor-pointer'><a href="/entrar"> <FontAwesomeIcon icon={faCircleUser} /> Entrar </a></li>
                    <li className='bg-gray-300 px-2 py-3 cursor-pointer rounded-full hover:bg-gray-200 transition-all duration-300'><a href="#" className='rounded'></a>Criar Conta</li>
                </ul>
            </motion.nav>

            {/* {    console.log(isMenuOpen)} */}
        </>
    )
}

export default NavBar

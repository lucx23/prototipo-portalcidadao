import React from 'react'

const Login = () => {
  return (
    <div className='max-w-5xl text-center mx-auto flex flex-col gap-8 pt-10 justify-center items-center'>
        <h1 className='text-4xl font-bold'>Login</h1>
        
        <form action="" className='flex flex-col gap-4'>
            <input type="email" className='bg-white px-6 py-4  rounded-lg text-lg outline-0' placeholder='CPF ou Email' />
            <input type="password" className='bg-white px-6 py-4  rounded-lg text-lg outline-0' placeholder='Senha' />
            <button className='bg-black rounded-2xl px-5 py-4 mt-4 text-white font-bold text-xl hover:bg-black/90 cursor-pointer transition-all duration-300'>Entrar</button>
            <a href="#" className='text-gray-600 transition-all hover:scale-105 hover:underline'>Esqueci a senha</a>
        </form>
    </div>
  )
}

export default Login

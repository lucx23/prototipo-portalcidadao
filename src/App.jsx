import React from 'react'
import NavBar from './components/NavBar.jsx'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <>
      <NavBar />
      <div className='bg-linear-to-b from-gray-300 via-gray-300 to-transparent h-96'>
        <Outlet />
      </div>
    </>
  )
}

export default App

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import Home from './routes/Home.jsx'
import Forma from './routes/Forma.jsx'
import Login from './routes/Login.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <div className='flex h-screen justify-center items-center text-2xl md:text-5xl font-bold'>Erro 404: Página não encontrada!</div>,
    children: [
      {path: '/', element: <Home />},
      {path: '/forma-login', element: <Forma />},
      {path: '/entrar', element: <Login />},
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import './index.css'
import Home from './Home'
import CadastroPage from './CadastroForm'
import LoginPage from './LoginForm'

createRoot(document.getElementById('root')).render(

  <StrictMode>
    
    <BrowserRouter>


      <Routes>
        
        <Route path="/" element={<Home />} />

        <Route path="/cadastro" element={<CadastroPage />} />

        <Route path="/login" element={<LoginPage />} />

      </Routes>

    </BrowserRouter>

  </StrictMode>,

)

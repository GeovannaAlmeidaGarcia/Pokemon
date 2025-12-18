import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import BarraPesquisa from './components/BarraPesquisa';
import Personagem from './components/Personagem';
import { fetchDados } from './services/ServicoPersonagem';
import DetalhePersonagem from './pages/DetalhePersonagem';
import Home from './pages/Home';


function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/personagens/:id" element={<DetalhePersonagem/>}></Route>
      </Routes>
    </Router>
  )
}

export default App

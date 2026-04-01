import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Palpites from './pages/Palpites';
import Home from './pages/Home';
import Jogos from './pages/Jogos';
import DetalhesJogo from './pages/DetalhesJogo';

// 1. Apresentamos o novo ecrã ao React
import Perfil from './pages/Perfil'; 

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-900 pb-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jogos" element={<Jogos />} />
          <Route path="/jogos/:id" element={<DetalhesJogo />} />
          <Route path="/palpites" element={<Palpites />} />
          
          {/* 2. Criamos a rota para o Perfil */}
          <Route path="/perfil" element={<Perfil />} />
        </Routes>
        
        <Navbar />
      </div>
    </BrowserRouter>
  );
}
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const local = useLocation();

  return (
    <nav className="fixed bottom-0 w-full bg-slate-900 border-t border-slate-800 text-slate-500 flex justify-around p-2 pb-6 z-50 shadow-[0_-10px_20px_rgba(0,0,0,0.5)]">
      <Link to="/" className={`flex flex-col items-center p-2 transition-colors ${local.pathname === '/' ? 'text-emerald-400' : 'hover:text-slate-300'}`}>
        <span className="text-xl mb-1">🏠</span>
        <span className="text-[9px] font-black uppercase tracking-widest">Home</span>
      </Link>
      
      <Link to="/jogos" className={`flex flex-col items-center p-2 transition-colors ${local.pathname.includes('/jogos') ? 'text-emerald-400' : 'hover:text-slate-300'}`}>
        <span className="text-xl mb-1">⚽</span>
        <span className="text-[9px] font-black uppercase tracking-widest">Jogos</span>
      </Link>
      
      <Link to="/palpites" className={`flex flex-col items-center p-2 transition-colors ${local.pathname === '/palpites' ? 'text-emerald-400' : 'hover:text-slate-300'}`}>
        <span className="text-xl mb-1">💎</span>
        <span className="text-[9px] font-black uppercase tracking-widest">Palpites</span>
      </Link>

      {/* NOVO: BOTÃO DO PERFIL */}
      <Link to="/perfil" className={`flex flex-col items-center p-2 transition-colors ${local.pathname === '/perfil' ? 'text-emerald-400' : 'hover:text-slate-300'}`}>
        <span className="text-xl mb-1">👤</span>
        <span className="text-[9px] font-black uppercase tracking-widest">Perfil</span>
      </Link>
    </nav>
  );
}
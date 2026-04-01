import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// 1. Aqui importamos a nossa "Base de Dados" centralizada!
import { baseDeDadosJogos } from '../data/jogos';

export default function Jogos() {
  const [filtroData, setFiltroData] = useState('hoje');

  // 2. O React vai procurar na base de dados apenas os jogos que correspondem ao dia selecionado
  const jogosExibidos = baseDeDadosJogos.filter(jogo => jogo.data === filtroData);

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-24 animate-in fade-in">
      
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 p-4">
        <h1 className="text-lg font-black text-white mb-4">PARTIDAS</h1>
        <div className="flex gap-3">
          <button
            onClick={() => setFiltroData('hoje')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              filtroData === 'hoje'
                ? 'bg-emerald-500 text-slate-900 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            Hoje
          </button>
          <button
            onClick={() => setFiltroData('amanha')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              filtroData === 'amanha'
                ? 'bg-emerald-500 text-slate-900 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            Amanhã
          </button>
        </div>
      </header>

      <main className="p-4 space-y-4">
        {/* Se não houver jogos, mostramos uma mensagem simpática */}
        {jogosExibidos.length === 0 && (
          <p className="text-center text-slate-500 text-sm mt-10">Nenhuma partida encontrada para esta data.</p>
        )}

        {jogosExibidos.map((jogo) => (
          <Link
            to={`/jogos/${jogo.id}`}
            key={jogo.id}
            className="block bg-slate-800 border border-slate-700 rounded-2xl p-4 active:scale-95 transition-transform"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{jogo.campeonato}</span>
              
              {/* Destaque visual se o jogo estiver a decorrer */}
              {jogo.status === 'ao-vivo' ? (
                <span className="text-[10px] font-bold text-red-500 flex items-center gap-1 animate-pulse border border-red-500/30 px-2 py-1 rounded bg-red-500/10">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span> AO VIVO
                </span>
              ) : (
                <span className="text-xs bg-slate-900 px-2 py-1 rounded text-emerald-400 font-mono border border-slate-700">{jogo.horario}</span>
              )}
            </div>

            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-sm w-24 truncate">{jogo.casa}</p>
                  {jogo.placarCasa !== null && <span className="font-mono text-emerald-400 font-bold">{jogo.placarCasa}</span>}
                </div>
                <div className="flex items-center gap-2">
                  <p className="font-bold text-sm w-24 truncate">{jogo.fora}</p>
                  {jogo.placarFora !== null && <span className="font-mono text-emerald-400 font-bold">{jogo.placarFora}</span>}
                </div>
              </div>

              <div className="flex flex-col items-end border-l border-slate-700 pl-3">
                <span className="text-[9px] uppercase font-black text-slate-500 mb-1">Leitura</span>
                <span className="text-sm font-black text-emerald-400">{jogo.leitura}</span>
              </div>
            </div>
          </Link>
        ))}
      </main>
    </div>
  );
}
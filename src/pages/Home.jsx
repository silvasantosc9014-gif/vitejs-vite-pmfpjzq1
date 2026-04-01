import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import { baseDeDadosJogos } from '../data/jogos';
// 1. Adicionamos o ícone RefreshCw da biblioteca
import { Download, X, RefreshCw } from 'lucide-react'; 

export default function Home() {
  const jogosDestaque = baseDeDadosJogos.slice(0, 2);
  
  const [mostrarBanner, setMostrarBanner] = useState(true);
  // 2. Novo estado para controlar a animação de "A carregar"
  const [isRefreshing, setIsRefreshing] = useState(false);

  // 3. Função que simula a ida à internet para atualizar dados
  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simula 1 segundo de carregamento
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-24 animate-in fade-in">
      
      {/* BANNER DE INSTALAÇÃO PWA */}
      {mostrarBanner && (
        <div className="bg-emerald-500 text-slate-900 px-4 py-3 flex items-center justify-between animate-in slide-in-from-top-2 shadow-lg shadow-emerald-500/20 z-50 relative">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 p-1.5 rounded-lg text-emerald-400 shadow-inner">
              <Download size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black uppercase tracking-wider leading-none mb-0.5">Instalar "Tá Pago"</span>
              <span className="text-[9px] font-bold opacity-80 uppercase tracking-widest">Acesso Rápido</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-[10px] bg-slate-900 text-emerald-400 px-3 py-2 rounded-lg font-black uppercase tracking-widest shadow-sm active:scale-95 transition-transform">
              Instalar
            </button>
            <button 
              onClick={() => setMostrarBanner(false)} 
              className="p-1 opacity-60 hover:opacity-100 transition-opacity active:scale-95"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* CABEÇALHO ATUALIZADO COM BOTÃO REFRESH */}
      <header className="flex justify-between items-center p-5 pt-8 bg-slate-800/50 border-b border-slate-800">
        <Logo size="text-2xl" showSubtitle={true} />
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleRefresh}
            className="p-2 bg-slate-800 border border-slate-700 rounded-full text-slate-400 hover:text-emerald-400 active:scale-95 transition-all"
            aria-label="Atualizar Dados"
          >
            {/* O ícone gira se isRefreshing for verdadeiro */}
            <RefreshCw size={16} className={isRefreshing ? "animate-spin text-emerald-500" : ""} />
          </button>
          <button className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/50 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform">
            Entrar
          </button>
        </div>
      </header>

      <div className="p-5 space-y-6">
        
        <section className="bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-2xl p-5 shadow-lg shadow-emerald-500/20 relative overflow-hidden">
          <div className="relative z-10">
            <span className="bg-slate-900 text-emerald-400 text-[10px] font-black uppercase px-2 py-1 rounded tracking-widest mb-2 inline-block">Projeção do Dia</span>
            <h2 className="text-xl font-black text-slate-900 mb-1">Bilhete Pronto Liberado</h2>
            <p className="text-sm text-slate-800 font-medium mb-4">Aceda à leitura estatística dos jogos da rodada.</p>
            <Link to="/palpites" className="bg-slate-900 text-white text-xs font-bold uppercase px-5 py-3 rounded-xl inline-block shadow-md active:scale-95 transition-transform">
              Ver Análise Premium
            </Link>
          </div>
          <div className="absolute -right-4 -bottom-4 text-7xl opacity-20">⚽</div>
        </section>

        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Principais de Hoje</h3>
            <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-2 py-1 rounded">Em Destaque</span>
          </div>
          
          <div className="space-y-3">
            {jogosDestaque.map(jogo => (
              <div key={jogo.id} className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-center justify-between shadow-sm">
                <div className="flex-1">
                  <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-1">{jogo.campeonato}</p>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm leading-none">{jogo.casa}</span>
                      {jogo.placarCasa !== null && <span className="text-emerald-400 font-mono text-xs font-bold">{jogo.placarCasa}</span>}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm leading-none">{jogo.fora}</span>
                      {jogo.placarFora !== null && <span className="text-emerald-400 font-mono text-xs font-bold">{jogo.placarFora}</span>}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end justify-center">
                  {jogo.status === 'ao-vivo' ? (
                    <span className="text-[10px] font-bold text-red-500 flex items-center gap-1 mb-2 animate-pulse bg-red-500/10 px-2 py-1 rounded border border-red-500/30">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span> AO VIVO
                    </span>
                  ) : (
                    <span className="text-xs bg-slate-900 px-2 py-1 rounded text-emerald-400 font-mono border border-slate-700 mb-2">{jogo.horario}</span>
                  )}
                  
                  <Link to={`/jogos/${jogo.id}`} className="text-[10px] text-emerald-500 hover:text-emerald-400 underline uppercase font-bold transition-colors">
                    Ver Leitura
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
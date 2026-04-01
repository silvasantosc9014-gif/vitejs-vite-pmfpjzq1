import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { baseDeDadosJogos } from '../data/jogos';

export default function DetalhesJogo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [abaAtiva, setAbaAtiva] = useState('geral');

  const jogo = baseDeDadosJogos.find(j => j.id === Number(id));

  if (!jogo) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-black text-emerald-400 mb-2">Jogo não encontrado</h1>
        <p className="text-slate-400 mb-6">A partida que procura não existe ou já terminou.</p>
        <button onClick={() => navigate('/jogos')} className="bg-slate-800 py-3 px-6 rounded-xl font-bold uppercase tracking-wider text-xs">
          Voltar aos Jogos
        </button>
      </div>
    );
  }

  // --- NOVA FUNCIONALIDADE: EVENTOS DA PARTIDA (TIMELINE) ---
  const eventosTimeline = [
    { id: 1, tempo: "14'", icone: "⚽", descricao: `Golo - ${jogo.casa}`, destaque: true },
    { id: 2, tempo: "28'", icone: "🟨", descricao: `Cartão Amarelo - ${jogo.fora}`, destaque: false },
    { id: 3, tempo: "45+2'", icone: "⚽", descricao: `Golo - ${jogo.fora}`, destaque: true },
    { id: 4, tempo: "62'", icone: "🔄", descricao: `Substituição - ${jogo.casa}`, destaque: false }
  ];

  const renderBarraEstatistica = (stat) => {
    const total = stat.casa + stat.fora;
    const pctCasa = total === 0 ? 50 : (stat.casa / total) * 100;
    const pctFora = total === 0 ? 50 : (stat.fora / total) * 100;
    const casaGanha = stat.casa > stat.fora;
    const foraGanha = stat.fora > stat.casa;

    return (
      <div key={stat.nome} className="mb-5">
        <div className="flex justify-between items-center text-xs font-bold mb-2">
          <span className={`w-8 text-left ${casaGanha ? 'text-emerald-400 font-black' : 'text-white'}`}>
            {stat.casa}{stat.tipo === '%' ? '%' : ''}
          </span>
          <span className="text-[10px] text-slate-400 uppercase tracking-widest text-center flex-1">
            {stat.nome}
          </span>
          <span className={`w-8 text-right ${foraGanha ? 'text-emerald-400 font-black' : 'text-white'}`}>
            {stat.fora}{stat.tipo === '%' ? '%' : ''}
          </span>
        </div>
        <div className="flex gap-1 h-2 rounded-full overflow-hidden bg-slate-900 border border-slate-800">
          <div 
            className={`h-full transition-all duration-1000 ${casaGanha ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-slate-700'}`} 
            style={{ width: `${pctCasa}%` }}
          ></div>
          <div 
            className={`h-full transition-all duration-1000 ${foraGanha ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-slate-700'}`} 
            style={{ width: `${pctFora}%` }}
          ></div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-24 animate-in fade-in slide-in-from-right-4">
      
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 p-4 flex items-center gap-4 shadow-sm">
        <button
          onClick={() => navigate(-1)}
          className="bg-slate-800 py-2 px-4 rounded-full text-slate-400 text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform"
        >
          ⬅ Voltar
        </button>
        <div className="flex flex-col">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{jogo.campeonato}</span>
          {jogo.status === 'ao-vivo' ? (
            <span className="text-[10px] font-bold text-red-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span> AO VIVO • {jogo.tempo}
            </span>
          ) : (
            <span className="text-[10px] font-bold text-emerald-500 flex items-center gap-1">
              {jogo.tempo}
            </span>
          )}
        </div>
      </header>

      <section className="p-6 bg-slate-800/30 border-b border-slate-800 flex items-center justify-center gap-6">
        <div className="flex flex-col items-center flex-1">
          <div className="w-12 h-12 bg-slate-800 rounded-full mb-2 border border-slate-700 shadow-inner flex items-center justify-center text-xl">🛡️</div>
          <span className="font-bold text-sm text-center tracking-tight text-slate-200">{jogo.casa}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-4xl font-black font-mono text-white drop-shadow-md">{jogo.placarCasa !== null ? jogo.placarCasa : '-'}</span>
          <span className="text-slate-600 font-black text-xl">x</span>
          <span className="text-4xl font-black font-mono text-white drop-shadow-md">{jogo.placarFora !== null ? jogo.placarFora : '-'}</span>
        </div>
        <div className="flex flex-col items-center flex-1">
          <div className="w-12 h-12 bg-slate-800 rounded-full mb-2 border border-slate-700 shadow-inner flex items-center justify-center text-xl">🛡️</div>
          <span className="font-bold text-sm text-center tracking-tight text-slate-200">{jogo.fora}</span>
        </div>
      </section>

      <nav className="flex border-b border-slate-800 bg-slate-900/50">
        <button 
          onClick={() => setAbaAtiva('geral')}
          className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
            abaAtiva === 'geral' ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          Visão Geral
        </button>
        <button 
          onClick={() => setAbaAtiva('leitura')}
          className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
            abaAtiva === 'leitura' ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          Leitura Estatística
        </button>
      </nav>

      <main className="p-5 mt-2">
        
        {abaAtiva === 'geral' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 space-y-6">
            
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 text-center border-b border-slate-800 pb-2">
                Estatísticas da Partida
              </h3>
              {jogo.estatisticas.length === 0 ? (
                <div className="text-center bg-slate-800/20 p-8 rounded-2xl border border-slate-800">
                  <p className="text-slate-500 text-sm">Estatísticas indisponíveis ou jogo não iniciado.</p>
                </div>
              ) : (
                <div className="space-y-2 bg-slate-800/20 p-5 rounded-2xl border border-slate-800">
                  {jogo.estatisticas.map((stat) => renderBarraEstatistica(stat))}
                </div>
              )}
            </div>

            {/* BLOCO DE TIMELINE (EVENTOS) AQUI */}
            {jogo.status !== 'agendado' && (
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 text-center border-b border-slate-800 pb-2 mt-8">
                  Eventos Principais
                </h3>
                
                <div className="bg-slate-800/20 p-5 rounded-2xl border border-slate-800 relative">
                  <div className="absolute left-10 top-6 bottom-6 w-0.5 bg-slate-800"></div>
                  
                  <div className="space-y-6 relative">
                    {eventosTimeline.map((evento) => (
                      <div key={evento.id} className="flex items-center gap-4">
                        <span className="text-xs font-mono font-bold text-slate-400 w-8 text-right">
                          {evento.tempo}
                        </span>
                        <div className="w-6 h-6 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center text-[10px] z-10 shadow-md">
                          {evento.icone}
                        </div>
                        <span className={`text-sm ${evento.destaque ? 'font-bold text-emerald-400' : 'text-slate-300'}`}>
                          {evento.descricao}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {abaAtiva === 'leitura' && (
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-emerald-500/20 rounded-2xl p-6 shadow-lg relative overflow-hidden animate-in fade-in slide-in-from-bottom-2">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl"></div>
            
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1 relative z-10">Confiança do Sistema</p>
            <h2 className="text-3xl font-black text-emerald-400 relative z-10 mb-4">{jogo.leitura}</h2>

            <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700/50 relative z-10">
               <p className="text-sm text-white font-bold mb-2">Cenário Desenhado</p>
               <p className="text-xs text-slate-400 leading-relaxed">
                 O {jogo.casa} apresenta um histórico ou volume de jogo que aponta para uma forte tendência nesta partida. Mantenha-se atento aos mercados de golos e cantos.
               </p>
            </div>
            
            <button className="w-full mt-4 bg-emerald-500 text-slate-900 font-black py-4 rounded-xl uppercase text-xs tracking-widest active:scale-95 transition-transform shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              Ver Odd de Valor
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
import React, { useState } from 'react';
import { User, ShieldCheck, Wallet, ChevronRight, LogOut, Bell } from 'lucide-react';

export default function Perfil() {
  // Estado para a nossa calculadora de Gestão de Banca
  const [bancaTotal, setBancaTotal] = useState(1000);

  // Cálculos automáticos de gestão de risco
  const unidadeSegura = (bancaTotal * 0.01).toFixed(2); // 1%
  const unidadeMedia = (bancaTotal * 0.025).toFixed(2); // 2.5%

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-28 animate-in fade-in">
      
      {/* CABEÇALHO DO PERFIL */}
      <header className="p-6 bg-slate-800/50 border-b border-slate-800 flex items-center gap-4">
        <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center border-2 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          <User size={32} className="text-emerald-400" />
        </div>
        <div>
          <h1 className="text-xl font-black text-white">João Silva</h1>
          <p className="text-xs text-slate-400 mb-1">joao.silva@email.com</p>
          <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase px-2 py-0.5 rounded border border-emerald-500/20">
            <ShieldCheck size={12} />
            Membro Premium
          </span>
        </div>
      </header>

      <main className="p-5 space-y-6">
        
        {/* CALCULADORA DE GESTÃO DE BANCA (O nosso diferencial UX) */}
        <section className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl"></div>
          
          <div className="flex items-center gap-2 mb-4 relative z-10">
            <Wallet size={18} className="text-emerald-500" />
            <h2 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Gestão de Banca</h2>
          </div>

          <div className="space-y-4 relative z-10">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Sua Banca Total (R$ / €)</label>
              <input 
                type="number" 
                value={bancaTotal}
                onChange={(e) => setBancaTotal(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white text-lg font-mono font-bold focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900/80 p-3 rounded-xl border border-emerald-500/20">
                <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1">Aposta Segura (1%)</p>
                <p className="text-lg font-black text-emerald-400 font-mono">${unidadeSegura}</p>
              </div>
              <div className="bg-slate-900/80 p-3 rounded-xl border border-yellow-500/20">
                <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1">Aposta Média (2.5%)</p>
                <p className="text-lg font-black text-yellow-400 font-mono">${unidadeMedia}</p>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 text-center">Recomendamos usar sempre a gestão segura nas nossas projeções.</p>
          </div>
        </section>

        {/* MENU DE OPÇÕES */}
        <section className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
          <button className="w-full p-4 flex items-center justify-between border-b border-slate-700/50 hover:bg-slate-700/50 transition-colors active:scale-[0.98]">
            <div className="flex items-center gap-3">
              <div className="bg-slate-900 p-2 rounded-lg text-slate-400"><Bell size={16} /></div>
              <span className="text-sm font-bold text-slate-200">Notificações de Jogos</span>
            </div>
            <ChevronRight size={18} className="text-slate-500" />
          </button>
          
          <button className="w-full p-4 flex items-center justify-between hover:bg-slate-700/50 transition-colors active:scale-[0.98]">
            <div className="flex items-center gap-3">
              <div className="bg-red-500/10 p-2 rounded-lg text-red-400"><LogOut size={16} /></div>
              <span className="text-sm font-bold text-red-400">Terminar Sessão</span>
            </div>
            <ChevronRight size={18} className="text-slate-500" />
          </button>
        </section>

      </main>
    </div>
  );
}
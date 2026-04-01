import React, { useState } from 'react';
import { Activity, CheckCircle, ShieldAlert, Lock, Mail, Key } from 'lucide-react';

export default function Palpites() {
  // --- ESTADOS DE AUTENTICAÇÃO ---
  const [isPremium, setIsPremium] = useState(false); // Agora começa como false para mostrar o login
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loadingAuth, setLoadingAuth] = useState(false);

  // --- ESTADOS DO PROJETOR PREMIUM ---
  const [mercados, setMercados] = useState(['1x2']);
  const [quantidade, setQuantidade] = useState(3);
  const [risco, setRisco] = useState('medio');
  const [carregando, setCarregando] = useState(false);
  const [bilhete, setBilhete] = useState(null);

  const opcoesMercado = ['1x2', 'Golos (Over/Under)', 'Ambos Marcam', 'Escanteios', 'Cartões', 'Dupla Chance', 'Handicap'];
  const opcoesQuantidade = [2, 3, 4, 5];

  const toggleMercado = (mercado) => {
    if (mercados.includes(mercado)) setMercados(mercados.filter(m => m !== mercado));
    else setMercados([...mercados, mercado]);
  };

  // --- FUNÇÕES DE SIMULAÇÃO ---

  // 1. Simula o Login no sistema
  const handleLogin = (e) => {
    e.preventDefault(); // Evita que a página recarregue ao submeter o formulário
    setLoadingAuth(true);
    
    // Simula tempo de resposta do servidor (1.5s)
    setTimeout(() => {
      setLoadingAuth(false);
      setIsPremium(true);
    }, 1500);
  };

  // 2. Simula o processamento dos dados estatísticos
  const gerarProjecaoEstatistica = () => {
    setCarregando(true);
    setBilhete(null);

    setTimeout(() => {
      setCarregando(false);
      setBilhete({
        oddTotal: risco === 'baixo' ? '2.15' : risco === 'medio' ? '4.80' : '12.50',
        confianca: risco === 'baixo' ? 'Alta (92%)' : risco === 'medio' ? 'Média (75%)' : 'Arrojada (45%)',
        recomendacoes: [
          { id: 101, jogo: 'Palmeiras x Flamengo', palpite: mercados[0] || 'Ambos Marcam' },
          { id: 201, jogo: 'Man. City x Arsenal', palpite: 'Vitória Casa' },
          { id: 301, jogo: 'Real Madrid x Barcelona', palpite: 'Mais de 2.5 Golos' },
          { id: 401, jogo: 'Milan x Juventus', palpite: 'Menos de 10 Cantos' },
          { id: 501, jogo: 'Bayern x Dortmund', palpite: 'Vitória Casa' }
        ].slice(0, quantidade)
      });
    }, 1500);
  };

  // ==========================================
  // ECRÃ 1: FORMULÁRIO DE LOGIN (PAYWALL)
  // ==========================================
  if (!isPremium) {
    return (
      <div className="min-h-screen bg-slate-900 text-white p-6 flex flex-col items-center justify-center pb-24 animate-in fade-in">
        <div className="w-full max-w-sm space-y-8">
          
          {/* Cabeçalho do Login */}
          <div className="text-center animate-in slide-in-from-bottom-4 duration-500">
            <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-700 shadow-inner">
              <Lock size={32} className="text-emerald-500" />
            </div>
            <h1 className="text-2xl font-black mb-2 text-white">Acesso Restrito</h1>
            <p className="text-slate-400 text-sm">Autentique-se para libertar a nossa Análise Estatística Avançada.</p>
          </div>

          {/* Formulário */}
          <form onSubmit={handleLogin} className="space-y-5 mt-8 animate-in slide-in-from-bottom-6 duration-700">
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">E-mail</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  type="email" 
                  required 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors" 
                  placeholder="seu@email.com" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Palavra-passe</label>
              <div className="relative">
                <Key size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  type="password" 
                  required 
                  value={senha} 
                  onChange={e => setSenha(e.target.value)} 
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors" 
                  placeholder="••••••••" 
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loadingAuth || !email || !senha} 
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-black py-4 rounded-xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 mt-4 flex justify-center items-center gap-2"
            >
              {loadingAuth ? (
                <>
                  <Activity size={18} className="animate-spin" />
                  <span>A VALIDAR...</span>
                </>
              ) : (
                'ENTRAR NO SISTEMA'
              )}
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 mt-6">
            Ainda não tem conta? <span className="text-emerald-400 font-bold cursor-pointer hover:underline">Criar agora</span>
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // ECRÃ 2: ÁREA PREMIUM (PROJETOR)
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-900 text-white p-5 pb-28 animate-in fade-in">
      <header className="mb-6 border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-black text-emerald-400 flex items-center gap-2">
          PROJETOR PREMIUM <span className="text-sm">💎</span>
        </h1>
        <p className="text-[11px] text-slate-400 uppercase font-bold tracking-widest mt-1">Configure a sua estratégia</p>
      </header>

      <div className="space-y-6">
        
        {!bilhete && !carregando && (
          <div className="space-y-6 animate-in fade-in">
            <section>
              <h2 className="text-xs font-bold text-slate-300 uppercase mb-3 flex items-center gap-2">
                <ShieldAlert size={14} className="text-emerald-500"/> Mercados Alvo
              </h2>
              <div className="flex flex-wrap gap-2">
                {opcoesMercado.map(mercado => (
                  <button key={mercado} onClick={() => toggleMercado(mercado)} className={`px-3 py-2 rounded-lg text-xs font-bold border transition-colors ${mercados.includes(mercado) ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'}`}>{mercado}</button>
                ))}
              </div>
            </section>
            
            <section>
              <h2 className="text-xs font-bold text-slate-300 uppercase mb-3">Qtd. de Jogos na Múltipla</h2>
              <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
                {opcoesQuantidade.map(num => <button key={num} onClick={() => setQuantidade(num)} className={`flex-1 py-2 text-sm font-bold rounded-md transition-colors ${quantidade === num ? 'bg-slate-700 text-emerald-400 shadow-sm' : 'text-slate-400'}`}>{num}</button>)}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-bold text-slate-300 uppercase mb-3">Perfil de Risco</h2>
              <div className="grid grid-cols-3 gap-2">
                <button onClick={() => setRisco('baixo')} className={`p-3 rounded-xl border transition-all ${risco === 'baixo' ? 'bg-slate-800 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]' : 'bg-slate-800/50 border-slate-700 text-slate-500'}`}>🟢 Seguro</button>
                <button onClick={() => setRisco('medio')} className={`p-3 rounded-xl border transition-all ${risco === 'medio' ? 'bg-slate-800 border-yellow-500 text-yellow-400 shadow-[0_0_10px_rgba(234,179,8,0.2)]' : 'bg-slate-800/50 border-slate-700 text-slate-500'}`}>🟡 Médio</button>
                <button onClick={() => setRisco('alto')} className={`p-3 rounded-xl border transition-all ${risco === 'alto' ? 'bg-slate-800 border-red-500 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.2)]' : 'bg-slate-800/50 border-slate-700 text-slate-500'}`}>🔴 Arrojado</button>
              </div>
            </section>

            <button 
              onClick={gerarProjecaoEstatistica}
              disabled={mercados.length === 0}
              className="w-full mt-4 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-black py-4 rounded-xl transition-all shadow-lg shadow-emerald-500/20 active:scale-95 disabled:opacity-50 disabled:active:scale-100"
            >
              GERAR PROJEÇÃO ESTATÍSTICA
            </button>
          </div>
        )}

        {carregando && (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in">
            <Activity size={48} className="text-emerald-500 animate-pulse" />
            <div>
              <p className="text-emerald-400 font-bold">A analisar estatísticas...</p>
              <p className="text-xs text-slate-400 mt-1">A cruzar dados de pressão e histórico.</p>
            </div>
          </div>
        )}

        {bilhete && !carregando && (
          <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-500">
            <div className="bg-slate-800 border border-emerald-500/30 rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(16,185,129,0.1)]">
              <div className="bg-emerald-500/10 p-4 border-b border-emerald-500/20 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-emerald-400" />
                  <span className="font-black text-emerald-400 uppercase text-xs tracking-widest">Bilhete Pronto</span>
                </div>
                <span className="text-[10px] bg-slate-900 text-slate-300 px-2 py-1 rounded font-bold uppercase tracking-wider">
                  Risco: {risco}
                </span>
              </div>
              
              <div className="p-4 space-y-3">
                {bilhete.recomendacoes.map((rec, index) => (
                  <div key={rec.id} className="flex items-center gap-3 border-b border-slate-700/50 pb-3 last:border-0 last:pb-0">
                    <div className="w-6 h-6 rounded-full bg-slate-700 text-[10px] font-black flex items-center justify-center text-slate-400">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{rec.jogo}</p>
                      <p className="text-xs text-emerald-400 font-bold mt-0.5">{rec.palpite}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900/50 p-4 border-t border-slate-700/50 flex justify-between items-end">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Confiança</p>
                  <p className="text-sm font-bold text-white">{bilhete.confianca}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Odd Justa</p>
                  <p className="text-2xl font-black text-emerald-400">{bilhete.oddTotal}</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setBilhete(null)}
              className="w-full bg-slate-800 border border-slate-700 text-slate-300 font-bold py-3 rounded-xl hover:bg-slate-700 transition-colors text-xs uppercase tracking-widest"
            >
              Gerar Nova Projeção
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
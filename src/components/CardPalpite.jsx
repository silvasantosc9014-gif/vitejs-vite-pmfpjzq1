import { gerarPalpiteIA } from '../services/api'

export default function CardPalpite({ jogo }) {
  // Chamamos a função de inteligência que está no api.js
  const palpite = gerarPalpiteIA(jogo);

  return (
    <div className="bg-slate-800/50 border-l-4 border-emerald-500 p-4 mt-2 rounded-r-xl animate-in slide-in-from-top-1 duration-300">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">🤖</span>
        <span className="font-black text-[10px] uppercase tracking-widest text-emerald-400">Análise da IA</span>
      </div>
      
      <p className="text-white font-bold text-sm mb-3">
        Palpite: <span className="text-emerald-400">{palpite.resultado}</span>
      </p>
      
      <div className="flex items-center justify-between bg-slate-900/50 p-2 rounded-lg">
        <span className="text-[10px] text-slate-500 font-bold uppercase">Confiança</span>
        <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">
          {palpite.confianca}
        </span>
      </div>
    </div>
  )
}
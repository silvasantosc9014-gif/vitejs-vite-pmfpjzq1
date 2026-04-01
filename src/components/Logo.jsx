export default function Logo({ size = 'text-2xl', showSubtitle = false }) {
  return (
    <div className={`flex items-center gap-2 animate-in fade-in duration-300`}>
      {/* ÍCONE DA LOGO: Um diamante vetorial (SVG) estilizado em Verde Esmeralda */}
      <svg 
        viewBox="0 0 100 100" 
        className={`${size === 'text-2xl' ? 'w-7 h-7' : 'w-10 h-10'} text-emerald-500 fill-current`} 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Um shield/diamond moderno representando vitória e precisão */}
        <path d="M50 2L98 25V75L50 98L2 75V25L50 2ZM50 14.5L14 31V69L50 85.5L86 69V31L50 14.5Z" opacity="0.4"/>
        <path d="M50 20L80 34V66L50 80L20 66V34L50 20Z"/>
      </svg>

      {/* TEXTO DA LOGO */}
      <div>
        <span className={`${size} font-black text-white italic tracking-tighter leading-none`}>
          TÁ PAGO
        </span>
        {showSubtitle && (
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold -mt-0.5 ml-1">
            Análise Esportiva
          </p>
        )}
      </div>
    </div>
  )
}
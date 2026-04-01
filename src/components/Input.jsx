export default function Input({ label, type = "text", placeholder }) {
  return (
    <div className="flex flex-col gap-2 w-full mb-4">
      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">
        {label}
      </label>
      <input 
        type={type}
        placeholder={placeholder}
        className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-600"
      />
    </div>
  )
}
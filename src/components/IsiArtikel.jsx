// Teks ditampilkan apa adanya oleh React, jadi HTML atau skrip di dalam artikel tidak pernah dijalankan.
export default function IsiArtikel({ teks = '', className = '' }) {
  return (
    <div className={`space-y-5 leading-relaxed text-slate-800 ${className}`}>
      {(teks || '').split(/\n{2,}/).filter((p) => p.trim()).map((paragraf, i) => (
        <p key={i} className="whitespace-pre-line break-words">{paragraf}</p>
      ))}
    </div>
  );
}

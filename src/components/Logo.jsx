export default function Logo({ className = 'text-xl', terang = false }) {
  return (
    <span className={`inline-flex items-center gap-2 font-bold tracking-tight ${terang ? 'text-white' : 'text-slate-900'} ${className}`}>
      <svg className={`h-[1.25em] w-[1.25em] ${terang ? 'text-blue-300' : 'text-blue-600'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2 2 7l10 5 10-5-10-5Z" />
        <path d="m2 17 10 5 10-5" />
        <path d="m2 12 10 5 10-5" />
      </svg>
      <span>Secural<span className={terang ? 'text-blue-300' : 'text-blue-600'}>ID</span></span>
    </span>
  );
}

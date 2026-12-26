export default function PenggunaTabel({ data, kosong, aksi }) {
  if (!data.length) {
    return <p className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">{kosong}</p>;
  }
  return (
    <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
      {data.map((orang) => (
        <li key={orang.email} className="flex min-h-[72px] items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div className="min-w-0">
            <p className="break-words font-semibold text-slate-900">{orang.username || 'Tanpa nama'}</p>
            <p className="break-words text-sm">{orang.email}</p>
          </div>
          {aksi && aksi(orang)}
        </li>
      ))}
    </ul>
  );
}

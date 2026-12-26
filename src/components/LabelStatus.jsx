import { STATUS } from '@/lib/artikel';

export default function LabelStatus({ status }) {
  const { teks, kelas } = STATUS[status] || { teks: 'Tidak diketahui', kelas: 'bg-slate-200 text-slate-800' };
  return <span className={`inline-block whitespace-nowrap rounded-md px-2.5 py-1 text-sm font-medium ${kelas}`}>{teks}</span>;
}

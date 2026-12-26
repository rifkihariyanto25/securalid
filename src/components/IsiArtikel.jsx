import { Fragment } from 'react';
import { blok } from '@/lib/artikel';

// Penulisan yang dikenali: "## " judul bagian, "- " daftar, "1. " daftar bernomor, [teks](https://...), dan ==tanda bahaya==.
// Sisanya ditampilkan React sebagai teks biasa, jadi HTML atau skrip di dalam artikel tidak pernah dijalankan.
const sebaris = (teks) =>
  teks.split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|==[^=]+==)/g).map((bagian, i) => {
    const tautan = bagian.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (tautan) return <a key={i} href={tautan[2]} target="_blank" rel="noopener noreferrer">{tautan[1]}</a>;
    if (/^==[^=]+==$/.test(bagian)) return <mark key={i}>{bagian.slice(2, -2)}</mark>;
    return <Fragment key={i}>{bagian}</Fragment>;
  });

export function Blok({ teks }) {
  const baris = teks.trim().split('\n');
  if (baris.length === 1 && baris[0].startsWith('## ')) return <h2>{sebaris(baris[0].slice(3))}</h2>;
  for (const [pola, Daftar] of [[/^- /, 'ul'], [/^\d+\. /, 'ol']]) {
    if (baris.every((b) => pola.test(b))) return <Daftar>{baris.map((b, i) => <li key={i}>{sebaris(b.replace(pola, ''))}</li>)}</Daftar>;
  }
  return <p className="whitespace-pre-line">{sebaris(teks.trim())}</p>;
}

export default function IsiArtikel({ teks }) {
  return <div className="isi">{blok(teks).map((b, i) => <Blok key={i} teks={b} />)}</div>;
}

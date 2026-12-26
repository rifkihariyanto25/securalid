// Satu lembar mewakili satu artikel. Tinggi maksimal dibatasi supaya tumpukan tidak keluar dari kotaknya.
export default function Tumpukan({ jumlah, kecil = false }) {
  const maks = kecil ? 6 : 8;
  const n = Math.min(jumlah, maks);
  const jarak = kecil ? 6 : Math.min(19, 110 / Math.max(1, n - 1));
  return (
    <span className={`tgk ${kecil ? 'kc' : ''}`} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => <i key={i} style={{ transform: `translateY(${-i * jarak}px) rotateX(58deg) rotateZ(45deg)` }} />)}
    </span>
  );
}

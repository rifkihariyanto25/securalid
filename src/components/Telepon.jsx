const TEBAL = 11;

// Badan telepon dari sebelas lapis bingkai, jadi sisinya terlihat tebal saat diputar tanpa pustaka 3D.
export default function Telepon({ children }) {
  return (
    <div className="telp">
      {Array.from({ length: TEBAL }, (_, i) => {
        const ujung = i === TEBAL - 1;
        const warna = i === 0 || ujung ? '#64748B' : '#1E293B';
        return <i key={i} className="tebal" style={{ transform: `translateZ(${-i * 2}px)`, ...(ujung ? { background: warna } : { border: `10px solid ${warna}` }) }} />;
      })}
      <div className="layar">{children}</div>
    </div>
  );
}

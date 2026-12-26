import { ImageResponse } from 'next/og';

const size = { width: 1200, height: 630 };

// Gambar yang tampil saat tautan dibagikan di WhatsApp dan media sosial.
export const gambarBagikan = (judul, topik) =>
  new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#EAF1FF', padding: 72, color: '#0F172A' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 44, fontWeight: 700 }}>
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2 2 7l10 5 10-5-10-5Z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" />
          </svg>
          <div style={{ display: 'flex' }}>Secural<span style={{ color: '#2563EB' }}>ID</span></div>
        </div>
        <div style={{ display: 'flex', fontSize: judul.length > 60 ? 62 : 76, lineHeight: 1.15, letterSpacing: -1.5 }}>{judul}</div>
        <div style={{ display: 'flex', fontSize: 32, color: '#334155' }}>{topik}</div>
      </div>
    ),
    size,
  );

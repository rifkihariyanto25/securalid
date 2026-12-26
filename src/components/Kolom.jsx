'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function Kolom({ id, label, type = 'text', bantuan, onChange, ...props }) {
  const [terlihat, setTerlihat] = useState(false);
  const sandi = type === 'password';
  return (
    <div className="f">
      <label htmlFor={id}>{label}</label>
      <div className="sandi">
        <input
          id={id}
          name={id}
          type={sandi && terlihat ? 'text' : type}
          required
          aria-describedby={bantuan ? `${id}-bantuan` : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={sandi ? '!pr-12' : undefined}
          {...props}
        />
        {sandi && (
          <button type="button" className="ikon" onClick={() => setTerlihat(!terlihat)} aria-label={`${terlihat ? 'Sembunyikan' : 'Tampilkan'} ${label.toLowerCase()}`}>
            {terlihat ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
          </button>
        )}
      </div>
      {bantuan && <small id={`${id}-bantuan`}>{bantuan}</small>}
    </div>
  );
}

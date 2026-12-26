'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function Kolom({ id, label, type = 'text', bantuan, onChange, ...props }) {
  const [terlihat, setTerlihat] = useState(false);
  const sandi = type === 'password';
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium text-slate-900">{label}</label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={sandi && terlihat ? 'text' : type}
          required
          aria-describedby={bantuan ? `${id}-bantuan` : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={`isian ${sandi ? 'pr-12' : ''}`}
          {...props}
        />
        {sandi && (
          <button
            type="button"
            onClick={() => setTerlihat(!terlihat)}
            aria-label={`${terlihat ? 'Sembunyikan' : 'Tampilkan'} ${label.toLowerCase()}`}
            className="absolute right-0 top-0 flex h-full w-12 items-center justify-center rounded-lg text-slate-600 hover:text-slate-900"
          >
            {terlihat ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
          </button>
        )}
      </div>
      {bantuan && <p id={`${id}-bantuan`} className="mt-1.5 text-sm text-slate-600">{bantuan}</p>}
    </div>
  );
}

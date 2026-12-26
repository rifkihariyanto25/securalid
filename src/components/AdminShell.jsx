'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import supabase, { ambilPeran } from '@/lib/supabase';
import Sidebar from './sidebar';

const SesiContext = createContext(null);
export const useSesi = () => useContext(SesiContext);

export default function AdminShell({ children }) {
  const router = useRouter();
  const [sesi, setSesi] = useState(null);

  useEffect(() => {
    let aktif = true;
    const periksa = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.replace('/login');
        return;
      }
      const peran = await ambilPeran();
      if (aktif) setSesi({ email: session.user.email, admin: peran !== 'penulis', superAdmin: peran === 'super' });
    };
    periksa();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') router.replace('/login');
    });
    return () => {
      aktif = false;
      subscription.unsubscribe();
    };
  }, [router]);

  if (!sesi) {
    return (
      <main className="flex min-h-screen items-center justify-center gap-3" role="status">
        <Loader2 className="animate-spin text-blue-600" aria-hidden="true" /> Memeriksa sesi...
      </main>
    );
  }

  return (
    <SesiContext.Provider value={sesi}>
      <div className="min-h-screen bg-slate-50 lg:flex">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </SesiContext.Provider>
  );
}

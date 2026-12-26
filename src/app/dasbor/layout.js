import AdminShell from '@/components/AdminShell';

export const metadata = { title: 'Dasbor', robots: { index: false, follow: false } };

export default function DasborLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}

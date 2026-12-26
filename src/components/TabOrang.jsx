import Link from 'next/link';

export default function TabOrang({ kini }) {
  return (
    <div className="tabo">
      {[['Penulis', '/dasbor/orang'], ['Admin', '/dasbor/admin']].map(([label, href]) => (
        <Link key={href} href={href} className={label === kini ? 'kini' : ''} aria-current={label === kini ? 'true' : undefined}>{label}</Link>
      ))}
    </div>
  );
}

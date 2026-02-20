import './globals.css';
import Link from 'next/link';
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const nav = ['news','rules','roadmap','gallery','donate','profile','status'];
  return <html lang='ru'><body><header className='p-4 border-b border-brass/40'><div className='max-w-6xl mx-auto flex gap-4'><Link href='/' className='font-bold text-brass'>IRONLANDS RP</Link>{nav.map(n=><Link key={n} href={`/${n}`} className='text-sm'>{n}</Link>)}<Link href='/admin/news' className='ml-auto text-blood'>Админка</Link></div></header><main className='max-w-6xl mx-auto p-6'>{children}</main></body></html>;
}

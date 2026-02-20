import Link from 'next/link';
import { getJson } from '@/lib/api';
export default async function AdminNews() { const news = await getJson('/news'); return <div className='space-y-4'><div className='flex justify-between'><h2 className='text-2xl'>Новости (админка)</h2><Link href='/admin/news/new' className='px-3 py-2 bg-blood rounded'>Создать</Link></div><table className='w-full text-left'><thead><tr><th>Заголовок</th><th>Slug</th></tr></thead><tbody>{news.map((n:any)=><tr key={n.id} className='border-t border-white/10'><td>{n.title}</td><td>{n.slug}</td></tr>)}</tbody></table></div>; }

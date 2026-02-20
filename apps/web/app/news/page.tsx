import { getJson } from '@/lib/api';
export default async function NewsPage() { const news = await getJson('/news'); return <div className='space-y-4'><h2 className='text-3xl text-brass'>Новости</h2>{news.map((n:any)=><article key={n.id} className='noir-card'><h3>{n.title}</h3><p>{n.excerpt}</p></article>)}</div>; }

import { getJson } from '@/lib/api';
export default async function GalleryPage() { const albums = await getJson('/gallery/albums'); return <div className='space-y-4'><h2 className='text-3xl text-brass'>Галерея</h2>{albums.map((a:any)=><div key={a.id} className='noir-card'>{a.title}</div>)}</div>; }

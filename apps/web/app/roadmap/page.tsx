import { getJson } from '@/lib/api';
export default async function RoadmapPage() { const roads = await getJson('/roadmap'); return <div className='space-y-4'><h2 className='text-3xl text-brass'>Дорожная карта</h2>{roads.map((r:any)=><div key={r.id} className='noir-card'><h3>{r.quarter}: {r.title}</h3></div>)}</div>; }

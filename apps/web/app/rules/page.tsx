import { getJson } from '@/lib/api';
export default async function RulesPage() { const sections = await getJson('/rules'); return <div className='space-y-4'><h2 className='text-3xl text-brass'>Правила</h2>{sections.map((s:any)=><div key={s.id} className='noir-card'><h3>{s.title} v{s.version}</h3></div>)}</div>; }

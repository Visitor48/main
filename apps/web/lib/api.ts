const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
export async function getJson(path: string) { const r = await fetch(`${API}${path}`, { next: { revalidate: 60 } }); return r.json(); }

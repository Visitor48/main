'use client';
import { useState } from 'react';
export default function NewNews() {
  const [message, setMessage] = useState('');
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = { slug: form.get('slug'), title: form.get('title'), excerpt: form.get('excerpt'), content: form.get('content'), tags: String(form.get('tags')).split(','), status: 'PUBLISHED' };
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/news`, { method:'POST', headers:{'Content-Type':'application/json','Authorization':`Bearer ${localStorage.getItem('accessToken')||''}`}, body: JSON.stringify(payload) });
    setMessage(res.ok ? 'Новость создана' : 'Ошибка создания');
  }
  return <form onSubmit={onSubmit} className='noir-card space-y-3'><h2 className='text-2xl'>Создание новости</h2><input name='title' placeholder='Заголовок' className='w-full bg-black/30 p-2'/><input name='slug' placeholder='slug' className='w-full bg-black/30 p-2'/><input name='excerpt' placeholder='Кратко' className='w-full bg-black/30 p-2'/><textarea name='content' placeholder='Контент' className='w-full bg-black/30 p-2'/><input name='tags' placeholder='tag1,tag2' className='w-full bg-black/30 p-2'/><button className='px-3 py-2 bg-brass text-black rounded'>Сохранить</button><p>{message}</p></form>;
}

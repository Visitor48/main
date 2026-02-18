'use client';

import { useState } from 'react';

export function LeadForm() {
  const [status, setStatus] = useState<string>('');

  async function handleSubmit(formData: FormData) {
    setStatus('Отправка...');
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(formData.entries()))
    });

    setStatus(res.ok ? 'Спасибо! Заявка отправлена.' : 'Ошибка отправки. Проверьте поля.');
  }

  return (
    <form action={handleSubmit} className="card" style={{ maxWidth: 560 }}>
      <input name="name" placeholder="Имя" required />
      <input name="email" type="email" placeholder="Email" required />
      <input name="phone" placeholder="Телефон" />
      <input name="company" placeholder="Компания" />
      <textarea name="message" placeholder="Опишите задачу" rows={5} required minLength={10} />
      <input name="honeypot" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
      <button className="btn primary" type="submit">
        Оставить заявку
      </button>
      <small>{status}</small>
    </form>
  );
}

import { redirect } from 'next/navigation';
import { login } from '@/lib/auth';

export default function AdminLoginPage() {
  async function handleLogin(formData: FormData) {
    'use server';
    const email = String(formData.get('email') ?? '');
    const password = String(formData.get('password') ?? '');
    const ok = await login(email, password);
    if (ok) redirect('/admin/dashboard');
    redirect('/admin/login?error=1');
  }

  return (
    <main className="container section" style={{ maxWidth: 420 }}>
      <h1>Вход в админку</h1>
      <form action={handleLogin} className="card">
        <input name="email" type="email" required placeholder="Email" />
        <input name="password" type="password" required placeholder="Пароль" />
        <button className="btn primary" type="submit">Войти</button>
      </form>
    </main>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Telegram-боты под ключ',
  description: 'Разработка Telegram-ботов для бизнеса: кейсы, цены, блог, контакты',
  openGraph: {
    title: 'Telegram-боты под ключ',
    description: 'Автоматизация продаж и поддержки в Telegram',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

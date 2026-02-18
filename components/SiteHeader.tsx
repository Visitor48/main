import Link from 'next/link';

const links = [
  ['Главная', '/'],
  ['Услуги', '/services'],
  ['Кейсы', '/cases'],
  ['Цены', '/pricing'],
  ['Блог', '/blog'],
  ['Контакты', '/contacts']
];

export function SiteHeader() {
  return (
    <header className="topbar">
      <div className="container">
        <nav>
          <strong>Telegram Bots Studio</strong>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {links.map(([title, href]) => (
              <Link key={href} href={href}>
                {title}
              </Link>
            ))}
            <Link className="btn primary" href="/contacts">
              Оставить заявку
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

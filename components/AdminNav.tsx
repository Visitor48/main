import Link from 'next/link';

const links = [
  ['Дашборд', '/admin/dashboard'],
  ['Услуги', '/admin/services'],
  ['Кейсы', '/admin/cases'],
  ['Тарифы', '/admin/pricing'],
  ['Отзывы', '/admin/testimonials'],
  ['Посты', '/admin/posts'],
  ['Страницы', '/admin/pages'],
  ['Заявки', '/admin/leads']
];

export function AdminNav() {
  return (
    <aside className="card" style={{ minWidth: 220, height: 'fit-content' }}>
      <strong>CMS</strong>
      <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
        {links.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </div>
    </aside>
  );
}

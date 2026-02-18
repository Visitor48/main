export function SiteFooter() {
  return (
    <footer className="section" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="container">© {new Date().getFullYear()} Telegram Bots Studio</div>
    </footer>
  );
}

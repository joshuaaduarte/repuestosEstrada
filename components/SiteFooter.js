export default function SiteFooter({ navItems }) {
  return (
    <footer className="footer" id="contacto">
      <div className="footer__brand">
        <img src="/logo.png" alt="Repuestos Estrada" className="brand__image" />
        <p>Los mejores en repuestos para cabezales de todo tipo.</p>
      </div>
      <div className="footer__links">
        {navItems.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </div>
      <p className="footer__copyright">Copyright Repuestos Estrada S.A.</p>
    </footer>
  );
}

export default function SiteHeader({
  navItems,
  currentPath,
  homeHref = "/",
  heroClassName = "page-hero",
  children,
}) {
  return (
    <header className={heroClassName}>
      <div className={`${heroClassName}__overlay`} />
      <nav className="topbar">
        <a className="brand" href={homeHref} aria-label="Repuestos Estrada">
          <img src="/logo.png" alt="Repuestos Estrada" className="brand__image" />
        </a>
        <div className="topbar__links">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={item.href === currentPath ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
      {children}
    </header>
  );
}

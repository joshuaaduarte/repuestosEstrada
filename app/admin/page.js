import SiteHeader from "@/components/SiteHeader";
import { adminSummaryCards } from "@/lib/inventory-data";
import { adminNavItems } from "@/lib/site-content";

export const metadata = {
  title: "Admin | Repuestos Estrada",
  description: "Panel administrativo para gestionar inventario y operaciones.",
};

export default function AdminPage() {
  return (
    <main className="page-shell admin-shell">
      <SiteHeader
        navItems={adminNavItems}
        currentPath="/admin"
        heroClassName="admin-hero"
      >
        <section className="page-hero__content">
          <p className="eyebrow">Admin</p>
          <h1>Centro de control del inventario</h1>
          <p className="page-hero__lead">
            Este panel es la base del futuro back office: autenticacion,
            administracion de stock, imagenes, movimientos y usuarios por rol.
          </p>
        </section>
      </SiteHeader>

      <section className="section admin-section">
        <div className="section__heading">
          <p className="eyebrow">Resumen operativo</p>
          <h2>Lo que debe ofrecer el admin desde el dia uno</h2>
          <p>
            La meta es que el negocio pueda actualizar existencias, revisar
            productos criticos y publicar inventario al sitio publico sin tocar
            codigo.
          </p>
        </div>

        <div className="admin-summary-grid">
          {adminSummaryCards.map((card) => (
            <article className="admin-summary-card" key={card.title}>
              <p className="admin-summary-card__label">{card.title}</p>
              <h3>{card.value}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>

        <div className="admin-checklist">
          <article className="admin-checklist__card">
            <h3>Flujos a implementar</h3>
            <ul>
              <li>Inicio de sesion con Supabase Auth</li>
              <li>Tabla de inventario con filtros y busqueda</li>
              <li>Formulario para crear y editar items</li>
              <li>Subida de imagenes a Supabase Storage</li>
              <li>Historial de movimientos y cambios de stock</li>
            </ul>
          </article>
          <article className="admin-checklist__card">
            <h3>Protecciones clave</h3>
            <ul>
              <li>Row Level Security en todas las tablas expuestas</li>
              <li>Roles de admin, manager y viewer</li>
              <li>Service role solo en servidor</li>
              <li>Rutas de admin protegidas con middleware y sesion</li>
              <li>Auditoria para cambios sensibles</li>
            </ul>
          </article>
        </div>
      </section>
    </main>
  );
}

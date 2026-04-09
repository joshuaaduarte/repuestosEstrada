import InventoryGrid from "@/components/InventoryGrid";
import SiteHeader from "@/components/SiteHeader";
import { inventoryCategories, inventoryItems } from "@/lib/inventory-data";
import { adminNavItems } from "@/lib/site-content";

export const metadata = {
  title: "Admin Inventario | Repuestos Estrada",
  description: "Vista administrativa del inventario de Repuestos Estrada.",
};

export default function AdminInventoryPage() {
  return (
    <main className="page-shell admin-shell">
      <SiteHeader
        navItems={adminNavItems}
        currentPath="/admin/inventario"
        heroClassName="admin-hero"
      >
        <section className="page-hero__content">
          <p className="eyebrow">Admin Inventario</p>
          <h1>Gestion de stock y catalogo</h1>
          <p className="page-hero__lead">
            Esta vista servira para listar, editar y publicar productos desde
            Supabase hacia el sitio publico.
          </p>
        </section>
      </SiteHeader>

      <section className="section inventory-page-section">
        <div className="section__heading">
          <p className="eyebrow">Vista preliminar</p>
          <h2>Modelo para la futura consola de inventario</h2>
          <p>
            Por ahora esta pantalla usa datos locales, pero ya representa el
            flujo final que conectaremos al backend.
          </p>
        </div>

        <div className="inventory__filters" aria-label="Categorias de inventario">
          {inventoryCategories.map((category, index) => (
            <span
              key={category}
              className={`inventory__pill${
                index === 0 ? " inventory__pill--active" : ""
              }`}
            >
              {category}
            </span>
          ))}
        </div>

        <InventoryGrid items={inventoryItems} />
      </section>
    </main>
  );
}

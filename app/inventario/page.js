import InventoryGrid from "@/components/InventoryGrid";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { inventoryCategories, inventoryItems } from "@/lib/inventory-data";
import { publicNavItems } from "@/lib/site-content";

export const metadata = {
  title: "Inventario | Repuestos Estrada",
  description: "Consulta el inventario actual de Repuestos Estrada.",
};

export default function InventarioPage() {
  return (
    <main className="page-shell">
      <SiteHeader navItems={publicNavItems} currentPath="/inventario">
        <section className="page-hero__content">
          <p className="eyebrow">Inventario Actual</p>
          <h1>Existencias listas para despacho</h1>
          <p className="page-hero__lead">
            Revise rapidamente inventario disponible por categoria, estado y
            sucursal. Este espacio ya vive como pagina independiente dentro del
            sitio.
          </p>
        </section>
      </SiteHeader>

      <section className="section inventory-page-section" id="inventario">
        <div className="section__heading">
          <p className="eyebrow">Consulta de inventario</p>
          <h2>Revision rapida del stock actual</h2>
          <p>
            Use esta vista para mostrar existencias vigentes de motores,
            repuestos, accesorios y componentes clave del transporte pesado.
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

        <div className="section__actions">
          <a className="button button--primary" href="/#contacto">
            Solicitar inventario completo
          </a>
        </div>
      </section>

      <SiteFooter navItems={publicNavItems} />
    </main>
  );
}

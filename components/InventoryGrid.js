export default function InventoryGrid({ items }) {
  return (
    <div className="inventory-grid">
      {items.map((item) => (
        <article className="inventory-card" key={item.id ?? item.name}>
          <div className="inventory-card__top">
            <p className="inventory-card__category">{item.category}</p>
            <span
              className={`inventory-card__badge inventory-card__badge--${item.condition
                .toLowerCase()
                .replaceAll(" ", "-")}`}
            >
              {item.condition}
            </span>
          </div>
          <h3>{item.name}</h3>
          <dl className="inventory-card__meta">
            <div>
              <dt>Existencia</dt>
              <dd>{item.stockLabel}</dd>
            </div>
            <div>
              <dt>Sucursal</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>SKU</dt>
              <dd>{item.sku}</dd>
            </div>
          </dl>
        </article>
      ))}
    </div>
  );
}

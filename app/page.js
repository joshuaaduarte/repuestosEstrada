import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { publicNavItems, serviceCards, testimonials } from "@/lib/site-content";

export default function HomePage() {
  return (
    <main className="page-shell">
      <SiteHeader
        navItems={publicNavItems}
        currentPath="/"
        homeHref="/#inicio"
        heroClassName="hero"
      >
        <section className="hero__content" id="inicio">
          <p className="eyebrow">Repuestos, motores y accesorios</p>
          <h1>
            Nuestro servicio,
            <br />
            su mejor Solucion
          </h1>
          <p className="hero__lead" id="sucursales">
            Contamos con sucursales que cubren las principales rutas del
            transporte pesado en Guatemala, El Salvador y Nicaragua.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#conocenos">
              Mayor informacion
            </a>
            <a className="button button--secondary" href="#servicios">
              Nuestros servicios
            </a>
          </div>
        </section>
      </SiteHeader>

      <section className="section intro" id="servicios">
        <div className="section__heading">
          <p className="eyebrow">Nuestros Servicios</p>
          <h2>Soluciones para transporte pesado con respaldo real</h2>
          <p>
            Los mejores en variedad de motores diesel, repuestos nuevos y
            usados, accesorios para cabezales, furgones y plataformas.
            Originales y genericos de marcas internacionales para resolver con
            calidad, existencias y servicio.
          </p>
        </div>

        <div className="card-grid">
          {serviceCards.map((card) => (
            <article className="service-card" key={card.title}>
              <img src={card.image} alt={card.title} />
              <div className="service-card__body">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="section__actions">
          <a className="button button--primary" href="#contacto">
            Hablar con el equipo
          </a>
        </div>
      </section>

      <section className="section about" id="conocenos">
        <div className="about__media">
          <img
            src="https://repuestosestrada.com/wp-content/uploads/2024/06/Freightliner-rojocabeal.jpg"
            alt="Repuestos Freightliner"
          />
        </div>
        <div className="about__content">
          <p className="eyebrow">Conocenos</p>
          <h2>Mas de 43 anos sirviendo al transporte pesado</h2>
          <p>
            Compartimos nuestra experiencia y dedicacion con pilotos,
            transportistas y mecanicos de diferentes areas de Guatemala, El
            Salvador y Nicaragua.
          </p>
          <p>
            Nuestro enfoque combina atencion personalizada, inventario util y
            acompanamiento tecnico para que cada compra tenga sentido operativo.
          </p>
          <a className="button button--secondary" href="#testimoniales">
            Ver testimoniales
          </a>
        </div>
      </section>

      <section className="section testimonials" id="testimoniales">
        <div className="section__heading section__heading--center">
          <p className="eyebrow">Testimoniales</p>
          <h2>Confianza construida en carretera</h2>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.name}>
              <p className="testimonial-card__quote">"{testimonial.quote}"</p>
              <div className="testimonial-card__author">
                <img src={testimonial.image} alt={testimonial.name} />
                <div>
                  <h3>{testimonial.name}</h3>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="road-banner" aria-hidden="true">
        <img
          src="https://repuestosestrada.com/wp-content/uploads/2024/06/camion-zapote-scaled.jpg"
          alt=""
        />
      </section>

      <SiteFooter navItems={publicNavItems} />
    </main>
  );
}

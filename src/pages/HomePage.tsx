import {
  ArrowRight,
  Cpu,
  Headset,
  Leaf,
  LogIn,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

interface HomePageProps {
  onOpenLogin: () => void;
}

const SERVICES = [
  {
    title: "Mantenimiento de Equipos",
    description:
      "Diagnóstico, mantenimiento preventivo y correctivo de computadores, portátiles e impresoras corporativas.",
    icon: Cpu,
  },
  {
    title: "Instalación y Redes",
    description:
      "Diseño, cableado estructurado y configuración de redes seguras para oficinas y comunidades.",
    icon: Network,
  },
  {
    title: "Asesorías Personalizadas",
    description:
      "Acompañamiento técnico y transformación digital adaptada a pymes y entornos educativos.",
    icon: Headset,
  },
  {
    title: "Innovación Sostenible",
    description:
      "Extensión de vida útil de hardware y optimización energética responsable.",
    icon: Leaf,
  },
];

const VALUES = [
  {
    name: "Calidad",
    detail: "Excelencia en cada intervención técnica y seguimiento de tickets.",
  },
  {
    name: "Innovación",
    detail: "Plataforma cloud moderna con trazabilidad en tiempo real.",
  },
  {
    name: "Compromiso",
    detail: "Atención oportuna enfocada en continuidad operativa.",
  },
  {
    name: "Confianza",
    detail: "Transparencia en diagnósticos, costos y niveles de acceso.",
  },
];

const TEAM = [
  {
    name: "Edgar José Salas",
    role: "Director de Operaciones · Admin",
    email: "edgar.salas@cun.edu.co",
  },
  {
    name: "John Edisson Mateus",
    role: "CEO · Soporte Técnico",
    email: "john.mateusc@cun.edu.co",
  },
  {
    name: "Sebastian Mesa Galeano",
    role: "Gerente de Proyectos · Soporte Técnico",
    email: "sebastian.mesag@cun.edu.co",
  },
];

export function HomePage({ onOpenLogin }: HomePageProps) {
  return (
    <div className="m3-landing">
      <header className="m3-landing-nav">
        <div className="m3-landing-nav__inner">
          <a href="#inicio" className="m3-landing-nav__brand">
            <img
              src="/esm-logo.png"
              alt="Logo ESM Soluciones"
              className="m3-landing-nav__logo"
            />
            <span>ESM Soluciones</span>
          </a>

          <nav className="m3-landing-nav__links" aria-label="Secciones">
            <a href="#servicios" className="m3-landing-nav__link">
              Servicios
            </a>
            <a href="#nosotros" className="m3-landing-nav__link">
              Misión y Valores
            </a>
            <a href="#equipo" className="m3-landing-nav__link">
              Equipo
            </a>
          </nav>

          <button
            type="button"
            className="m3-btn m3-btn--filled"
            onClick={onOpenLogin}
          >
            <LogIn size={16} />
            Portal Help Desk
          </button>
        </div>
      </header>

      <main className="m3-landing__main" id="inicio">
        <section className="m3-hero">
          <div className="m3-hero__content">
            <span className="m3-chip m3-chip--info">
              <Sparkles size={13} />
              Plataforma Help Desk & Mantenimiento TI
            </span>
            <h1 className="m3-hero__title">
              Impulsando tu futuro con soluciones tecnológicas confiables
            </h1>
            <p className="m3-hero__desc">
              En <strong>ESM Soluciones</strong> conectamos empresas y
              comunidades con soporte técnico especializado, mantenimiento de
              equipos de cómputo e impresión y gestión centralizada de órdenes
              de servicio en la nube.
            </p>
            <div className="m3-hero__actions">
              <button
                type="button"
                className="m3-btn m3-btn--filled"
                onClick={onOpenLogin}
              >
                Ingresar al Portal
                <ArrowRight size={16} />
              </button>
              <a href="#servicios" className="m3-btn m3-btn--tonal">
                Explorar servicios
              </a>
            </div>
          </div>

          <div className="m3-hero__visual">
            <img
              src="/esm-logo.png"
              alt="ESM Soluciones"
              className="m3-hero__logo"
            />
            <span className="m3-chip m3-chip--success">
              <ShieldCheck size={13} />
              Operación Cloud · GCP + Neon PostgreSQL
            </span>
          </div>
        </section>

        <section id="servicios">
          <div className="m3-section__head">
            <p className="m3-section__eyebrow">Lo que hacemos</p>
            <h2 className="m3-section__title">Nuestros Servicios</h2>
          </div>
          <div className="m3-grid">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article className="m3-feature-card" key={service.title}>
                  <div className="m3-feature-card__icon">
                    <Icon size={20} />
                  </div>
                  <h3 className="m3-feature-card__title">{service.title}</h3>
                  <p className="m3-feature-card__text">{service.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="nosotros">
          <div className="m3-section__head">
            <p className="m3-section__eyebrow">Misión y Principios</p>
            <h2 className="m3-section__title">Por qué elegir ESM Soluciones</h2>
          </div>
          <div className="m3-grid">
            {VALUES.map((item) => (
              <article className="m3-feature-card" key={item.name}>
                <h3 className="m3-feature-card__title">{item.name}</h3>
                <p className="m3-feature-card__text">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="equipo">
          <div className="m3-section__head">
            <p className="m3-section__eyebrow">Talento humano</p>
            <h2 className="m3-section__title">Nuestro Equipo</h2>
          </div>
          <div className="m3-grid">
            {TEAM.map((member) => (
              <article className="m3-feature-card" key={member.email}>
                <div className="m3-feature-card__icon">
                  <Users size={20} />
                </div>
                <h3 className="m3-feature-card__title">{member.name}</h3>
                <p className="m3-feature-card__text">{member.role}</p>
                <span className="m3-table__mono">{member.email}</span>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="m3-footer">
        <div className="m3-footer__inner">
          <strong>ESM Soluciones · Bogotá D.C.</strong>
          <span>Cra. 30 Paralela NQS · esmsoluciones@gmail.com · +57 301 576 5867</span>
        </div>
      </footer>
    </div>
  );
}

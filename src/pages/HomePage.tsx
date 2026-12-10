import {
  ArrowRight,
  Cpu,
  Headset,
  Leaf,
  LogIn,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

interface HomePageProps {
  onOpenLogin: () => void;
}

const SERVICES = [
  {
    title: "Mantenimiento de Equipos y Software",
    description:
      "Diagnóstico, mantenimiento preventivo y correctivo de computadores de escritorio, portátiles e impresoras corporativas.",
    icon: Cpu,
  },
  {
    title: "Instalación y Redes",
    description:
      "Diseño, cableado estructurado y configuración de redes empresariales y conectividad para hogares y comunidades.",
    icon: Network,
  },
  {
    title: "Asesorías Personalizadas",
    description:
      "Acompañamiento técnico y modernización tecnológica adaptada a pymes, consultorios y entornos educativos.",
    icon: Headset,
  },
  {
    title: "Innovación y Sostenibilidad",
    description:
      "Extensión de la vida útil del hardware y optimización energética para reducir costos e impacto ambiental.",
    icon: Leaf,
  },
];

const VALUES = [
  {
    name: "Calidad",
    detail:
      "Excelencia en cada intervención técnica, garantizando equipos estables y clientes satisfechos.",
  },
  {
    name: "Innovación",
    detail:
      "Mejora continua y adopción de herramientas modernas para resolver retos tecnológicos.",
  },
  {
    name: "Compromiso",
    detail:
      "Atención oportuna y dedicada enfocada en la continuidad operativa de tu negocio.",
  },
  {
    name: "Confianza",
    detail:
      "Transparencia en diagnósticos, tiempos de respuesta y presupuestos claros.",
  },
];

const TEAM = [
  {
    name: "John Edisson Mateus",
    role: "CEO & Dirección Estratégica",
  },
  {
    name: "Edgar José Salas",
    role: "Director de Operaciones",
  },
  {
    name: "Sebastian Mesa Galeano",
    role: "Gerente de Proyectos",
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
              Nosotros
            </a>
            <a href="#equipo" className="m3-landing-nav__link">
              Equipo
            </a>
            <a href="#contacto" className="m3-landing-nav__link">
              Contacto
            </a>
          </nav>

          <button
            type="button"
            className="m3-btn m3-btn--outlined"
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
              Soluciones Tecnológicas Integrales
            </span>
            <h1 className="m3-hero__title">
              Impulsando tu futuro con soporte técnico e infraestructura confiable
            </h1>
            <p className="m3-hero__desc">
              En <strong>ESM Soluciones</strong> ayudamos a empresas,
              consultorios y comunidades a mantener su tecnología funcionando al
              100%: mantenimiento especializado de computadores e impresoras,
              redes y asesoría digital a la medida.
            </p>
            <div className="m3-hero__actions">
              <a href="#contacto" className="m3-btn m3-btn--filled">
                Solicitar asesoría
                <ArrowRight size={16} />
              </a>
              <a href="#servicios" className="m3-btn m3-btn--tonal">
                Ver servicios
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
              Soporte Certificado · Bogotá y Región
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
              <article className="m3-feature-card" key={member.name}>
                <div className="m3-feature-card__icon">
                  <Users size={20} />
                </div>
                <h3 className="m3-feature-card__title">{member.name}</h3>
                <p className="m3-feature-card__text">{member.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contacto">
          <div className="m3-section__head">
            <p className="m3-section__eyebrow">Atención directa</p>
            <h2 className="m3-section__title">Contáctanos</h2>
          </div>
          <div className="m3-grid">
            <article className="m3-feature-card">
              <div className="m3-feature-card__icon">
                <Mail size={20} />
              </div>
              <h3 className="m3-feature-card__title">Correo Comercial</h3>
              <p className="m3-feature-card__text">esmsoluciones@gmail.com</p>
            </article>
            <article className="m3-feature-card">
              <div className="m3-feature-card__icon">
                <Phone size={20} />
              </div>
              <h3 className="m3-feature-card__title">Línea de Atención</h3>
              <p className="m3-feature-card__text">+57 301 576 5867</p>
            </article>
            <article className="m3-feature-card">
              <div className="m3-feature-card__icon">
                <MapPin size={20} />
              </div>
              <h3 className="m3-feature-card__title">Sede Principal</h3>
              <p className="m3-feature-card__text">
                Cra. 30 Paralela NQS, Bogotá D.C.
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer className="m3-footer">
        <div className="m3-footer__inner">
          <strong>ESM Soluciones · Tecnología y Mantenimiento</strong>
          <span>esmsoluciones@gmail.com · +57 301 576 5867</span>
        </div>
      </footer>
    </div>
  );
}
